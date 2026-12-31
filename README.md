# Base Portal

Khung dựng sẵn cho các trang quản trị (admin portal) của công ty. Đã có sẵn:
- đăng nhập và phân quyền;
- layout responsive;
- bộ component;
- 8 màn mẫu để copy.

Mục tiêu: dự án mới clone về là làm nghiệp vụ ngay, không phải dựng lại từ đầu.

## 1. Chạy thử trong 2 phút

```powershell
npm install
npm run dev
```

Mở http://localhost:5173. File `.env.development` đang bật sẵn 2 cờ:

- `VITE_AUTH_DISABLED=true`: bỏ qua đăng nhập, coi như có mọi quyền.
- `VITE_USE_MOCK=true`: dùng dữ liệu giả, không cần backend.

| Lệnh | Việc |
|---|---|
| `npm run dev` | Chạy dev |
| `npm run build` | Kiểm tra kiểu rồi build ra thư mục `dist/` |
| `npm run type-check` | Chỉ kiểm tra kiểu |
| `npm run lint` | ESLint, tự sửa lỗi sửa được |
| `npm run format` | Prettier |

## 2. Công nghệ

| Số | Việc | Dùng |
|---|---|---|
| 1 | Khung | Vue 3.5, TypeScript, Vite |
| 2 | Giao diện | antdv-next, Tailwind 4, icon Tabler |
| 3 | Form | VeeValidate + Yup |
| 4 | Gọi API | axios, bọc trong `useApi` |
| 5 | State | Pinia (lưu phiên vào localStorage) |
| 6 | Khác | vue-router, dayjs, vue-sonner (toast), ApexCharts (biểu đồ) |

Tất cả đều là bản miễn phí.

## 3. Xem mẫu ở đâu

Mở menu **Showcase** trên sidebar. Mỗi mục là một màn hoàn chỉnh, code nằm ở `src/views/app/`:

| Số | Màn | Dùng khi | Code |
|---|---|---|---|
| 1 | List | Danh sách: tìm kiếm, lọc, sắp xếp, chọn nhiều, phân trang, menu thao tác | `product/ProductListView.vue` |
| 2 | Form | Thêm/sửa: đủ loại ô nhập, validate, trường hiện theo điều kiện | `showcase/form/`, `product/ProductCreateView.vue` |
| 3 | Detail | Xem chi tiết: thông tin, tab, lịch sử | `showcase/detail/` |
| 4 | Modal | Xác nhận, xóa, nhập lý do, form trong hộp thoại | `showcase/modal/` |
| 5 | Feedback | Toast, alert, đang tải, rỗng, lỗi có nút thử lại | `showcase/feedback/` |
| 6 | Upload | Ảnh đại diện, nhiều ảnh, file đính kèm, kéo thả | `showcase/upload/` |
| 7 | Dashboard | Ô số liệu, biểu đồ, bảng nhỏ | `showcase/dashboard/` |
| 8 | Phân quyền | Ẩn/hiện theo vai trò, ma trận quyền | `showcase/permission/` |

Làm màn mới thì copy màn gần giống nhất rồi sửa.

## 4. Cấu trúc thư mục

```
src/
├─ assets/        icon (icons/index.ts) và style chung, màu theme (styles/main.css)
├─ components/
│  ├─ base/       Base*: bọc mỏng component antdv-next. Màn hình chỉ dùng các component này
│  ├─ common/     ghép từ Base*: PageList, PageForm, PageHeader, ModalDelete...
│  └─ layouts/    khung trang: sidebar, header
├─ composables/   useApi, useAsync, useAuth, usePermission, useToast, use<Tính năng>
├─ constants/     hằng số: route, menu, quyền, regex, câu thông báo...
├─ router/        khai báo route và guard kiểm tra đăng nhập/quyền
├─ schemas/       schema Yup dùng chung
├─ services/      hàm gọi API, mỗi tính năng một file
│  └─ mocks/      dữ liệu giả, cùng kiểu với service thật
├─ store/         Pinia: thông tin người dùng, token
├─ types/         kiểu TypeScript
├─ utils/         hàm tiện ích: định dạng, tải file, token...
└─ views/
   ├─ app/<tính năng>/   màn hình, kèm component và hằng riêng của tính năng
   ├─ auth/              đăng nhập
   └─ error/             403, 404
```

## 5. Làm một màn mới

Ví dụ thêm màn "Đơn hàng":

1. **Route**: khai báo tên và đường dẫn trong `src/constants/router.ts`, rồi thêm route trong `src/router/admin.ts`.
   - `meta.title`: tên hiện trên breadcrumb và tab trình duyệt.
   - `meta.permission`: quyền cần có để vào màn.
   - `meta.parent`: màn cha, dùng cho breadcrumb của trang con.
2. **Menu**: thêm mục vào nhóm phù hợp trong `src/constants/menu.ts`. Nhóm không có `label` thì các mục hiện thẳng, không có tiêu đề nhóm.
3. **Quyền**: thêm mã quyền vào `src/constants/permission.ts`.
4. **API**: viết `services/orderService.ts`, `services/mocks/orderMock.ts` và `composables/useOrder.ts` (xem mục 6).
5. **Màn hình**: copy màn mẫu vào `src/views/app/order/`, rồi sửa cột, trường và luật validate.

Header của trang (icon và breadcrumb) tự lấy từ menu và route. Không cần truyền tiêu đề.

## 6. Gọi API

Luồng luôn là: **view → composable → service → `useApi`**. View không import service.

```ts
// services/orderService.ts
export const orderApi = {
  getOrderList: async (params: OrderQuery) =>
    (await useApi().get<PagingResponse<Order>>(API_URL.ORDERS, { params })).data,
  deleteOrder: async (id: number) => {
    await useApi().delete(`${API_URL.ORDERS}/${id}`, { showSuccess: true });
  },
};
export const orderService = IS_MOCK ? orderMockService : orderApi;

// composables/useOrder.ts
export const useOrder = () => ({
  list: useAsync(orderService.getOrderList),
  remove: useAsync(orderService.deleteOrder),
});

// trong view
const { list } = useOrder();
const { data, loading, error } = list;
const { success } = await list.run(query);
```

**`useApi` lo sẵn những việc sau:**

| Số | Việc | Ghi chú |
|---|---|---|
| 1 | Gỡ vỏ `{ code, message, data }` | Service nhận thẳng `data`. Thành công khi `code` là `0` hoặc `200` |
| 2 | Báo lỗi | Một chỗ duy nhất báo lỗi bằng toast, cho mọi trường hợp: HTTP lỗi, `code` khác thành công, mất mạng, quá giờ |
| 3 | Hết phiên (401) | Đăng xuất và về trang đăng nhập |
| 4 | Thiếu quyền (403) | Tải lại danh sách quyền |
| 5 | Chuyển trang | Hủy các request đọc đang chờ |
| 6 | Request trùng | Hai request giống hệt nhau chạy cùng lúc thì chỉ gửi một |

**Tùy chọn cho từng request** (truyền trong config của axios):

| Tùy chọn | Tác dụng |
|---|---|
| `showSuccess: true` hoặc `'Câu riêng'` | Hiện toast thành công |
| `skipError: [mã lỗi]` | Không toast các mã này, để màn tự xử lý (ví dụ gắn lỗi vào ô "Tên đã tồn tại") |
| `keepOnRouteChange: true` | Chuyển trang thì không hủy request này |

**`useAsync`:**
- `run()` không ném lỗi, mà trả về `{ success, data, error }`, nên không cần `try/catch`.
- `loading`, `error`, `data` luôn theo lần gọi mới nhất.
- Rời màn rồi thì kết quả trả về sau đó bị bỏ qua.

**Dữ liệu giả:**
- Mỗi service có một file trong `services/mocks/`, export object cùng kiểu với service thật (`typeof orderApi`).
- Hàm `mockRequest` giả lập chờ 300ms và hiện toast giống `useApi`.
- Màn hình không biết mình đang chạy dữ liệu giả. Có backend thì đặt `VITE_USE_MOCK=false` là xong.

## 7. Phân quyền

Quyền là danh sách mã (ví dụ `product.edit`), lấy từ API `me` sau khi đăng nhập. Có 3 chỗ áp dụng:

| Số | Chỗ | Cách khai báo | Không đủ quyền thì |
|---|---|---|---|
| 1 | Route | `meta: { permission: PERMISSION.ORDER_VIEW }` | Chuyển sang trang 403 |
| 2 | Menu | `permission` của mục trong `constants/menu.ts` | Ẩn mục. Nhóm hết mục thì ẩn cả nhóm |
| 3 | Nút | `<BaseButton :permission="PERMISSION.ORDER_DELETE" />`, mục của `BaseDropdown` | Ẩn nút |

Trong code, kiểm tra quyền bằng `usePermission().hasPermission(...)`. Màn Showcase **Phân quyền** cho phép chọn vai trò để xem nút nào bị ẩn.

## 8. Cấu hình `.env`

| Biến | Ý nghĩa |
|---|---|
| `VITE_API_BASE_URL` | Địa chỉ backend |
| `VITE_API_PROXY_TARGET` | Khi chạy dev, chuyển `/api` sang địa chỉ này để tránh lỗi CORS. Không bắt buộc |
| `VITE_AUTH_DISABLED` | `true`: bỏ qua đăng nhập, coi như có mọi quyền |
| `VITE_USE_MOCK` | `true`: dùng dữ liệu giả thay cho backend |
| `VITE_DEV_PORT` | Đổi cổng chạy dev. Không bắt buộc |

`VITE_AUTH_DISABLED` và `VITE_USE_MOCK` **chỉ có tác dụng khi chạy dev**. Bản build luôn bắt đăng nhập và gọi API thật. Mẫu cấu hình xem trong `.env.example`.

## 9. Build và deploy

```powershell
npm run build
```

- Kết quả nằm trong `dist/`, là các file tĩnh, đặt lên Nginx hoặc server tĩnh bất kỳ.
- Router dùng chế độ history, nên server phải trả `index.html` cho mọi đường dẫn. Với Nginx: `try_files $uri /index.html;`.
- Biến `VITE_*` được gắn cứng vào file lúc build. Đổi địa chỉ backend thì phải build lại.

## 10. Quy ước bắt buộc

1. Màn hình chỉ dùng `Base*` và `components/common/*`.
   - Prop khác của antdv-next thì truyền thẳng vào `Base*`.
   - Chưa có `Base*` cần dùng thì hỏi trước khi tạo mới.
2. `Base*` chỉ emit sự kiện. Logic nghiệp vụ nằm ở màn hình.
3. Class viết theo BEM (`product-list-view__toolbar`). Style viết bằng `@apply` trong `<style scoped>`. ESLint chặn class Tailwind viết thẳng trong template.
4. Màu lấy từ theme trong `main.css` (`text-primary`, `bg-surface`), không viết mã màu.
5. Dùng hằng có sẵn (`REGEX`, `TEXT`, `PERMISSION`, `ROUTE_NAME`), không viết chuỗi rời.
6. Không viết comment khi code đã tự rõ nghĩa, không để code chết.
7. Trước khi tạo merge request, chạy `npm run type-check` và `npm run lint`.

Chi tiết đầy đủ xem trong `CLAUDE.md`.

## 11. Làm việc cùng AI

Base được viết để AI (Claude Code, Cursor...) làm theo đúng quy ước:

- `CLAUDE.md` ghi đủ quy ước. AI đọc file này mỗi khi bắt đầu.
- `.claude/skills/antdv-next/` chứa tài liệu và ví dụ của từng component antdv-next. AI tra ở đây thay vì viết theo trí nhớ.
- Câu lệnh mẫu hiệu quả: *"Làm màn danh sách Đơn hàng giống màn List trong Showcase, cột: mã, khách hàng, tổng tiền, trạng thái, ngày tạo"*.
- Nhờ AI liệt kê component, trường và luật validate trước, duyệt xong mới cho viết code.
