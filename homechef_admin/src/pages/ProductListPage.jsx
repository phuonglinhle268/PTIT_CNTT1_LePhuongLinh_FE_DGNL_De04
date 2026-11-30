import { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import api from '../api/axiosClient';
import ConfirmDialog from '../components/ConfirmDialog';
import ProductTable from '../components/ProductTable';
import { useToast } from '../context/ToastContext';
import useCategories from '../hooks/useCategories';

function ProductListPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();
  const categories = useCategories();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const [target, setTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  function reload() {
    setReloadKey((k) => k + 1);
  }

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError('');
    api
      .get('/products?page=1&limit=15')
      .then((res) => {
        if (!ignore) setProducts(res.data.data);
      })
      .catch((err) => {
        if (ignore) return;
        setError(err.response?.data?.message ?? err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  function closeDialog() {
    setTarget(null);
    setDeleteError('');
  }

  async function confirmDelete() {
    if (deleting) return;
    setDeleting(true);
    setDeleteError('');
    try {
      await api.delete(`/products/${target.id}`);
      closeDialog();
      showToast('Đã xoá sản phẩm');
      reload();
    } catch (err) {
      setDeleteError(err.response?.data?.message ?? err.message);
    } finally {
      setDeleting(false);
    }
  }

  const categoryMap = {};
  for (const c of categories) {
    categoryMap[c.id] = c.name;
  }

  let content;
  if (loading) {
    content = (
      <p className="state-box" data-testid="loading">
        Đang tải...
      </p>
    );
  } else if (error) {
    content = (
      <div className="state-box error-box">
        <p data-testid="error-message">{error}</p>
        <button type="button" className="btn" data-testid="retry-button" onClick={reload}>
          Thử lại
        </button>
      </div>
    );
  } else if (products.length === 0) {
    content = (
      <p className="state-box" data-testid="empty-state">
        Không có sản phẩm nào
      </p>
    );
  } else {
    content = <ProductTable products={products} onDelete={setTarget} categoryMap={categoryMap} />;
  }

  return (
    <>
      <div className="page-toolbar">
        <h1>Sản phẩm</h1>
        <button
          type="button"
          className="btn btn-primary"
          data-testid="add-button"
          onClick={() => navigate({ pathname: '/products/new', search: location.search })}
        >
          Thêm sản phẩm
        </button>
      </div>

      {content}

      <Outlet context={{ reload }} />

      {target && (
        <ConfirmDialog
          message={`Bạn có chắc muốn xoá "${target.name}"?`}
          onYes={confirmDelete}
          onNo={closeDialog}
          busy={deleting}
          error={deleteError}
        />
      )}
    </>
  );
}

export default ProductListPage;