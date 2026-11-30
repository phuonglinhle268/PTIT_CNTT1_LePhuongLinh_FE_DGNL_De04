import { useState } from 'react';
import useCategories from '../hooks/useCategories';
import { validateProduct } from '../utils/validate';

function ProductForm({ initialValues, onSubmit }) {
  const categories = useCategories();
  const [form, setForm] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (saving) return;

    const found = validateProduct(form);
    setErrors(found);
    setFormError('');
    if (Object.keys(found).length > 0) return;

    setSaving(true);
    try {
      await onSubmit({
        name: form.name.trim(),
        sku: form.sku,
        category: form.category,
        price: Number(form.price),
        stock: Number(form.stock),
        status: form.status,
      });
    } catch (err) {
      const status = err.response?.status;
      const data = err.response?.data;
      const field = data?.field ?? (status === 409 ? 'sku' : null);
      if (field) setErrors({ [field]: data?.message ?? 'Dữ liệu không hợp lệ' });
      else setFormError(data?.message ?? err.message);
      setSaving(false);
    }
  }

  function showError(name) {
    return (
      errors[name] && (
        <p className="field-error" data-testid={`field-error-${name}`}>
          {errors[name]}
        </p>
      )
    );
  }

  return (
    <form className="product-form" data-testid="product-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="name">Tên sản phẩm</label>
        <input id="name" name="name" value={form.name} onChange={handleChange} />
        {showError('name')}
      </div>

      <div className="form-group">
        <label htmlFor="sku">SKU</label>
        <input id="sku" name="sku" value={form.sku} onChange={handleChange} placeholder="ABC12345" />
        {showError('sku')}
      </div>

      <div className="form-group">
        <label htmlFor="category">Danh mục</label>
        <select id="category" name="category" value={form.category} onChange={handleChange}>
          <option value="">-- Chọn danh mục --</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        {showError('category')}
      </div>

      <div className="form-group">
        <label htmlFor="price">Giá</label>
        <input id="price" name="price" inputMode="decimal" value={form.price} onChange={handleChange} />
        {showError('price')}
      </div>

      <div className="form-group">
        <label htmlFor="stock">Tồn kho</label>
        <input id="stock" name="stock" inputMode="numeric" value={form.stock} onChange={handleChange} />
        {showError('stock')}
      </div>

      <div className="form-group">
        <label htmlFor="status">Trạng thái</label>
        <select id="status" name="status" value={form.status} onChange={handleChange}>
          <option value="active">Đang bán</option>
          <option value="inactive">Ngừng bán</option>
        </select>
        {showError('status')}
      </div>

      {formError && (
        <p className="field-error" data-testid="form-error" role="alert">
          {formError}
        </p>
      )}

      <button type="submit" className="btn btn-primary" data-testid="submit-button" disabled={saving}>
        {saving ? 'Đang lưu...' : 'Lưu'}
      </button>
    </form>
  );
}

export default ProductForm;