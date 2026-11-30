import { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import api from '../api/axiosClient';
import ConfirmDialog from '../components/ConfirmDialog';
import ProductTable from '../components/ProductTable';
import { useToast } from '../context/ToastContext';
import useCategories from '../hooks/useCategories';
import useDebounce from '../hooks/useDebounce';
import useProductSearch from '../hooks/useProductSearch';

function ProductListPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { showToast } = useToast();
  const categories = useCategories();

  const qFromUrl = searchParams.get('q') || '';
  const categoryFromUrl = searchParams.get('category') || '';
  const statusFromUrl = searchParams.get('status') || '';
  const rawPage = parseInt(searchParams.get('page') || '1', 10);
  const pageFromUrl = !isNaN(rawPage) && rawPage > 0 ? rawPage : 1;

  const [searchQuery, setSearchQuery] = useState(qFromUrl);
  const debouncedQuery = useDebounce(searchQuery, 450);

  const [target, setTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  useEffect(() => {
    setSearchQuery(qFromUrl);
  }, [qFromUrl]);

  useEffect(() => {
    const trimmed = debouncedQuery.trim();
    if (trimmed !== qFromUrl) {
      const newParams = {};
      if (trimmed) newParams.q = trimmed;
      if (categoryFromUrl) newParams.category = categoryFromUrl;
      if (statusFromUrl) newParams.status = statusFromUrl;
      newParams.page = 1;
      setSearchParams(newParams);
    }
  }, [debouncedQuery, qFromUrl, categoryFromUrl, statusFromUrl, setSearchParams]);

  function handleCategoryChange(e) {
    const newCat = e.target.value;
    const newParams = {};
    if (searchQuery.trim()) newParams.q = searchQuery.trim();
    if (newCat) newParams.category = newCat;
    if (statusFromUrl) newParams.status = statusFromUrl;
    newParams.page = 1;
    setSearchParams(newParams);
  }

  function handleStatusChange(e) {
    const newStatus = e.target.value;
    const newParams = {};
    if (searchQuery.trim()) newParams.q = searchQuery.trim();
    if (categoryFromUrl) newParams.category = categoryFromUrl;
    if (newStatus) newParams.status = newStatus;
    newParams.page = 1;
    setSearchParams(newParams);
  }

  const { data: products, total, loading, error, reload } = useProductSearch({
    q: qFromUrl,
    category: categoryFromUrl,
    status: statusFromUrl,
    page: pageFromUrl,
    limit: 15,
  });

  const totalPages = Math.max(1, Math.ceil(total / 15));

  useEffect(() => {
    if (!loading && total > 0 && pageFromUrl > totalPages) {
      const newParams = {};
      if (qFromUrl) newParams.q = qFromUrl;
      if (categoryFromUrl) newParams.category = categoryFromUrl;
      if (statusFromUrl) newParams.status = statusFromUrl;
      newParams.page = totalPages;
      setSearchParams(newParams, { replace: true });
    }
  }, [loading, total, totalPages, pageFromUrl, qFromUrl, categoryFromUrl, statusFromUrl, setSearchParams]);

  function handlePrevPage() {
    if (pageFromUrl > 1) {
      const newParams = {};
      if (qFromUrl) newParams.q = qFromUrl;
      if (categoryFromUrl) newParams.category = categoryFromUrl;
      if (statusFromUrl) newParams.status = statusFromUrl;
      newParams.page = pageFromUrl - 1;
      setSearchParams(newParams);
    }
  }

  function handleNextPage() {
    if (pageFromUrl < totalPages) {
      const newParams = {};
      if (qFromUrl) newParams.q = qFromUrl;
      if (categoryFromUrl) newParams.category = categoryFromUrl;
      if (statusFromUrl) newParams.status = statusFromUrl;
      newParams.page = pageFromUrl + 1;
      setSearchParams(newParams);
    }
  }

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
    content = (
      <>
        <ProductTable products={products} onDelete={setTarget} categoryMap={categoryMap} />
        <div className="pagination" data-testid="pagination">
          <button
            type="button"
            className="btn"
            data-testid="page-prev"
            onClick={handlePrevPage}
            disabled={pageFromUrl <= 1}
          >
            Trước
          </button>
          <span className="page-current" data-testid="page-current">
            {pageFromUrl} / {totalPages}
          </span>
          <button
            type="button"
            className="btn"
            data-testid="page-next"
            onClick={handleNextPage}
            disabled={pageFromUrl >= totalPages}
          >
            Sau
          </button>
        </div>
      </>
    );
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

      <div className="filter-bar">
        <input
          type="text"
          data-testid="search-input"
          placeholder="Tìm theo tên hoặc SKU..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select
          data-testid="category-filter"
          value={categoryFromUrl}
          onChange={handleCategoryChange}
        >
          <option value="">Tất cả</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          data-testid="status-filter"
          value={statusFromUrl}
          onChange={handleStatusChange}
        >
          <option value="">Tất cả</option>
          <option value="active">Đang bày bán</option>
          <option value="inactive">Tạm ngưng bán</option>
        </select>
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
