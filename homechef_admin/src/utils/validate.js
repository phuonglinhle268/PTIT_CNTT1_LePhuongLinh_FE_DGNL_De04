export function validateProduct(values) {
  const errors = {};

  const name = String(values.name ?? '').trim();
  if (!name) errors.name = 'Vui lòng nhập tên sản phẩm';
  else if (name.length < 3 || name.length > 100)
    errors.name = 'Tên sản phẩm phải từ 3 đến 100 ký tự';

  const sku = String(values.sku ?? '').trim();
  if (!sku) errors.sku = 'Vui lòng nhập SKU';
  else if (!/^[A-Z]{3}\d{5}$/.test(sku))
    errors.sku = 'SKU phải đúng dạng ABC12345 (3 chữ in hoa, 5 chữ số)';

  if (!values.category) errors.category = 'Vui lòng chọn danh mục';

  const priceText = String(values.price ?? '').trim();
  const price = Number(priceText);
  if (!priceText) errors.price = 'Vui lòng nhập giá';
  else if (Number.isNaN(price) || price <= 0) errors.price = 'Giá phải là số lớn hơn 0';

  const stockText = String(values.stock ?? '').trim();
  const stock = Number(stockText);
  if (!stockText || !Number.isInteger(stock) || stock < 0)
    errors.stock = 'Tồn kho phải là số nguyên không âm';

  return errors;
}
