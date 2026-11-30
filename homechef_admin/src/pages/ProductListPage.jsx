import sampleProducts from '../data/sample';
import ProductTable from '../components/ProductTable';

function ProductListPage() {
  return (
    <>
      <div className="page-toolbar">
        <h1>Sản phẩm</h1>
        <button
          type="button"
          className="btn btn-primary"
          data-testid="add-button"
        >
          Thêm sản phẩm
        </button>
      </div>

      <ProductTable products={sampleProducts} />
    </>
  );
}
export default ProductListPage;


