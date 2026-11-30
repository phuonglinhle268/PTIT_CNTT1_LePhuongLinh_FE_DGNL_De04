import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useOutletContext, useParams } from 'react-router-dom';
import api from '../api/axiosClient';
import Modal from '../components/Modal';
import ProductForm from '../components/ProductForm';
import { useToast } from '../context/ToastContext';

function EditProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();
  const outletContext = useOutletContext();
  const reload = outletContext?.reload;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError('');
    setProduct(null);
    api
      .get(`/products/${id}`)
      .then((res) => {
        if (!ignore) setProduct(res.data);
      })
      .catch((err) => {
        if (ignore) return;
        if (err.response?.status === 404) setError('Không tìm thấy sản phẩm');
        else setError(err.response?.data?.message ?? err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [id]);

  async function handleSubmit(payload) {
    await api.put(`/products/${id}`, payload);
    showToast('Đã cập nhật sản phẩm');
    reload?.();
    navigate({ pathname: '/products', search: location.search });
  }

  let body;
  if (loading) {
    body = <p data-testid="loading">Đang tải...</p>;
  } else if (error) {
    body = <p className="error-box" data-testid="error-message">{error}</p>;
  } else {
    body = (
      <ProductForm
        key={id}
        initialValues={{
          name: product.name,
          sku: product.sku,
          category: product.category,
          price: String(product.price),
          stock: String(product.stock),
          status: product.status,
        }}
        onSubmit={handleSubmit}
      />
    );
  }

  return <Modal title="Sửa sản phẩm">{body}</Modal>;
}

export default EditProductPage;