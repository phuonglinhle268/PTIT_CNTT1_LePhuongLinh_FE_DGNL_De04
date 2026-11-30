import { useNavigate, useOutletContext } from 'react-router-dom';
import api from '../api/axiosClient';
import Modal from '../components/Modal';
import ProductForm from '../components/ProductForm';
import { useToast } from '../context/ToastContext';

const emptyProduct = {
  name: '',
  sku: '',
  category: '',
  price: '',
  stock: '0',
  status: 'active',
};

function NewProductPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const outletContext = useOutletContext();
  const reload = outletContext?.reload;

  async function handleSubmit(payload) {
    await api.post('/products', payload);
    showToast('Đã thêm sản phẩm');
    reload?.();
    navigate('/products');
  }

  return (
    <Modal title="Thêm sản phẩm">
      <ProductForm initialValues={emptyProduct} onSubmit={handleSubmit} />
    </Modal>
  );
}

export default NewProductPage;
