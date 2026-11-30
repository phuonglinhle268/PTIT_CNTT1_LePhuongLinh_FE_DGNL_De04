import { useLocation, useNavigate } from 'react-router-dom';
import { categoryNames } from '../data/sample';
import { formatPrice } from '../utils/format';

function ProductRow({ product, onDelete, categoryMap }) {
  const navigate = useNavigate();
  const location = useLocation();
  const isActive = product.status === 'active';
  const categoryLabel =
    categoryMap?.[product.category] ?? categoryNames[product.category] ?? product.category;

  return (
    <tr data-testid="product-row">
      <td data-label="Tên">{product.name}</td>
      <td data-label="SKU">{product.sku}</td>
      <td data-label="Danh mục">{categoryLabel}</td>
      <td data-label="Giá">{formatPrice(product.price)}</td>
      <td data-label="Tồn kho">
        {product.stock === 0 ? (
          <span className="out-of-stock">Cháy hàng</span>
        ) : (
          product.stock
        )}
      </td>
      <td data-label="Trạng thái">
        <span
          data-testid="product-status"
          className={isActive ? 'badge badge-active' : 'badge badge-inactive'}
        >
          {isActive ? 'Đang bày bán' : 'Tạm ngưng bán'}
        </span>
      </td>
      <td data-label="Thao tác">
        <div className="actions">
          <button
            type="button"
            className="btn"
            data-testid="edit-button"
            onClick={() => navigate({ pathname: `/products/${product.id}/edit`, search: location.search })}
          >
            Sửa
          </button>
          <button
            type="button"
            className="btn btn-danger-outline"
            data-testid="delete-button"
            onClick={() => onDelete(product)}
          >
            Xoá
          </button>
        </div>
      </td>
    </tr>
  );
}

export default ProductRow;