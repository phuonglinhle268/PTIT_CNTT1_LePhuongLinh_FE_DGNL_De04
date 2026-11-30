import ProductRow from "./ProductRow";

function ProductTable({ products, onDelete, categoryMap }){
    return (
        <table className="product-table" data-testid="product-table">
            <thead>
                <tr>
                    <th>Tên</th>
                    <th>SKU</th>
                    <th>Danh mục</th>
                    <th>Giá</th>
                    <th>Tồn kho</th>
                    <th>Trạng thái</th>
                    <th>Thao tác</th>
                </tr>
            </thead>
            <tbody>
                {products.map( (p) => (
                    <ProductRow key={p.id} product={p} onDelete={onDelete} categoryMap={categoryMap} />
                ))}
            </tbody>
        </table>
    );
}
export default ProductTable;





























