# BÀI LÀM – ĐÁNH GIÁ NĂNG LỰC FRONTEND (K24)

- **Mã đề:** 04
- **Họ tên:** Lê Phương Linh
- **Lớp:** K24-CNTT1
- **Link repository:** https://github.com/phuonglinhle268/PTIT_CNTT1_LePhuongLinh_FE_DGNL_De04
- **Hệ điều hành (Windows/macOS):** Windows
- **Mã commit P2 đã nộp trước phút 90 (gõ `git log --oneline -1`):** a61c8c9
- **Phiên bản Node.js (gõ `node -v`):** v22.18.0

## 4.1. Giao diện danh sách sản phẩm

> Pha 1 – mức AI-0 (không dùng AI).

> Chấm trực tiếp trên mã nguồn thư mục homechef_admin. Đánh dấu `[x]` vào các mục đã làm để tự kiểm tra.

- [x] 4.1.1. Bố cục trang
- [x] 4.1.2. Bảng sản phẩm
- [x] 4.1.3. Định dạng dữ liệu
- [x] 4.1.4. Hiển thị trên điện thoại

## 4.2. Thêm, sửa, xoá sản phẩm qua API

> Pha 1 – mức AI-0 (không dùng AI).

> Chấm trực tiếp trên mã nguồn thư mục homechef_admin.

- [x] 4.2.1. Tải danh sách
- [x] 4.2.2. Form thêm sản phẩm
- [x] 4.2.3. Gửi form
- [x] 4.2.4. Sửa sản phẩm
- [x] 4.2.5. Xoá sản phẩm

## 4.3. Tìm kiếm, lọc và phân trang

> Pha 2 – mức AI-2 (được dùng AI, ghi nhật ký ở Mục 4.3.5).

> Mục 4.3.1 đến 4.3.3 và ý c của Mục 4.3.4 chấm trực tiếp trên mã nguồn.

- [x] 4.3.1. Tìm kiếm và lọc
- [x] 4.3.2. Phân trang
- [x] 4.3.3. Đồng bộ URL

### 4.3.4. Phản biện mã do AI sinh

#### a) Thao tác làm danh sách hiển thị sai

Các bước thao tác:

```text
1. Mở terminal trong thư mục homechef_admin, khởi động API ở chế độ chậm: npm run api:cham
2. Mở ứng dụng trên trình duyệt tại địa chỉ http://localhost:5173/products
3. Nhập từ khoá "noi" vào ô tìm kiếm (search-input).
4. Ngay sau đó (trong vòng dưới 2 giây), xoá nhanh từ khoá và nhập từ khoá "dao".
```

Kết quả hiển thị:

```text
Ô tìm kiếm đang hiển thị từ khoá "dao", nhưng bảng sản phẩm lại hiển thị danh sách các loại nồi (Nồi inox, Nồi áp suất, Nồi lẩu...).
```

Kết quả đúng:

```text
Bảng sản phẩm phải hiển thị các loại dao (Dao thái thịt, Dao chặt xương, Dao gọt hoa quả...) khớp với từ khoá mới nhất "dao" trên ô tìm kiếm.
```

#### b) Vì sao hook hiển thị sai

Hook `useProductSearch_ai.js` bị lỗi bất đồng bộ cạnh tranh (Race Condition):
Khi đổi từ khoá từ "noi" sang "dao", request cũ tìm "noi" bị trễ 2,5 giây vẫn đang xử lý trên mạng trong khi request mới tìm "dao" chỉ mất 0,1 giây. Request "dao" trả về trước và cập nhật danh sách, nhưng sau đó request "noi" phản hồi muộn và ghi đè lên state dữ liệu, do hook không có cơ chế hủy request cũ (`AbortController`) hay kiểm tra tính hiệu lực của request khi các tham số thay đổi.

#### c) Hook đã sửa

> Chấm trực tiếp trên file src/hooks/useProductSearch.js và trang danh sách.

### 4.3.5. Nhật ký dùng AI (giữ – sửa – loại bỏ)

> Ghi ít nhất 2 lần dùng AI có ảnh hưởng đến mã nộp. Không dùng AI trong Pha 2 thì xoá bảng và ghi "Không sử dụng AI trong Pha 2".

| Lần | Câu lệnh chính gửi cho AI | Đoạn mã hoặc ý AI đưa ra (file) | Quyết định (giữ/sửa/loại bỏ) | Lý do | Bằng chứng kiểm chứng (chạy thử gì, kết quả) |
|---|---|---|---|---|---|
| 1 | Viết custom hook useProductSearch tải danh sách sản phẩm với axios, dùng AbortController để huỷ request cũ khi tham số thay đổi tránh race condition. | File `src/hooks/useProductSearch.js`: Khởi tạo `new AbortController()`, gán `signal: controller.signal` vào `api.get`, gọi `controller.abort()` trong cleanup của `useEffect`. | Sửa | Mã AI sinh thiếu hàm `reload` để refetch dữ liệu sau khi thêm/sửa/xoá sản phẩm hoặc bấm "Thử lại", và chưa bỏ qua `controller.signal.aborted` trong `finally` dẫn đến việc tắt trạng thái `loading` sai thời điểm khi có request mới nối tiếp. Đã sửa thêm hàm `reload` và kiểm tra signal trước khi `setLoading(false)`. | Chạy API với `npm run api:cham`, nhập "noi" rồi đổi sang "dao": request "noi" bị huỷ (CanceledError), danh sách cập nhật chính xác các sản phẩm dao, không bị ghi đè. |
| 2 | Viết custom hook useDebounce nhận giá trị và độ trễ 450ms để trì hoãn cập nhật từ khóa tìm kiếm. | File `src/hooks/useDebounce.js`: Sử dụng `useState` và `useEffect` với `setTimeout`/`clearTimeout` để cập nhật `debouncedValue` sau khoảng thời gian `delay`. | Giữ | Đoạn mã ngắn gọn, đúng chuẩn React hook, giải quyết đúng yêu cầu không gửi request liên tục khi đang gõ phím. | Gõ liền từ "noi" trong ô `search-input`, kiểm tra Network Tab trong Chrome DevTools chỉ có đúng 1 request được gửi đi sau khi người dùng ngừng gõ 450ms. |
| 3 | Cách đồng bộ các bộ lọc tìm kiếm, danh mục, trạng thái và phân trang lên URL Search Params bằng React Router 6. | File `src/pages/ProductListPage.jsx`: Đọc các tham số từ `useSearchParams`, cập nhật URL bằng `setSearchParams`, chuyển về `page=1` khi thay đổi bộ lọc. | Sửa | Mã ban đầu chưa xử lý đồng bộ hai chiều khi người dùng bấm nút Back/Forward của trình duyệt và chưa ép kiểu số an toàn cho `page`. Đã bổ sung `useEffect` đồng bộ `searchQuery` theo URL và hàm chuyển trang có kiểm tra giới hạn. | Mở trực tiếp URL `/products?q=dao&category=knife&status=active&page=2`: ô tìm kiếm, dropdown, số trang và bảng sản phẩm hiển thị đúng; bấm Back/Forward trình duyệt các bộ lọc đổi tương ứng. |
