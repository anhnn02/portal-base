# Base portal task

Cập nhật: 30/12/2026

Dự án mới, dựng riêng tại `D:\VISUAL_CODE\BASE\base-portal`. `vue-3-base` là base cũ đang dựng dở, chỉ là nguồn để chép phần dùng lại được. Portal cũ `omni-chanel` chỉ để hiểu nghiệp vụ.

Trạng thái: `pending` (chờ chốt), `chốt` (đã quyết), `xong` (đã làm).

| # | Việc | Trạng thái | Đề xuất hiện tại |
|---|---|---|---|
| 1 | Thư viện UI | chốt | antdv-next |
| 2 | Responsive | chốt | Giữ bảng, thu cột phụ vào trong dòng (demo v4) |
| 3 | Validate | chốt | VeeValidate + Yup |
| 4 | Phân quyền | chốt | Quyền động, hằng số `PERMISSION`, một hàm `checkPermissions` |
| 5 | Các thư viện còn lại | chốt | Vue Router, Pinia, axios, Tailwind 4, dayjs, ApexCharts, Tabler |
| 6 | Cấu trúc thư mục | chốt | Chia theo loại file như vue-3-base, component riêng nằm trong `views/app/<tính năng>/components/`, Product là màn mẫu CRUD |
| 7 | Dựng dự án base-portal | xong phần cài và khung, danh sách file chép chờ duyệt | Tạo Vue + Vite mới, cài từng thứ, rồi mới chép từ vue-3-base |
| 8 | Dùng AI với antdv-next | chốt, đã làm | Skill, `CLAUDE.md`, type-check chặt |

## Làm tiếp từ đâu (30/12/2026)

Hiện trạng: `base-portal` đã cài đủ thư viện và có khung chạy được (type-check, lint, build đạt, mở trình duyệt không lỗi). Đã commit lần đầu (`330e295`). `vue-3-base` không bị sửa.

Thứ tự làm tiếp:

1. (xong) Duyệt và chạy bộ lệnh 9 bước.
2. (xong) Cấu hình ra khung ở mục 7. Đã có `CLAUDE.md` và type-check chặt.
3. (đã duyệt 30/12/2026) Danh sách file chép từ `vue-3-base` ở mục 7. Đã chép luồng gọi API từ cấu hình tới màn Product (chưa commit), chạy đúng 32 trường hợp với backend giả kiểu omni-chanel.
4. Làm các `Base*`, sau đó làm màn mẫu Product.
5. Viết kế hoạch gửi anh Hoàn khi đã chốt hết.

Còn chờ chốt: không còn mục nào. Riêng 5.14d cần hỏi backend đã có hệ thống ghi log chưa.

Đã chốt ngày 30/12/2026 (trước đây nằm ở bảng chờ chốt):

| Số | Mục | Đã chốt |
|---|---|---|
| 1 | 2.2. Form, bộ lọc chia cột | Theo độ rộng khung chứa (container query): từ 512px ra 2 cột, từ 768px ra 3 cột (bộ lọc 4 cột) |
| 2 | 2.5. Form ở màn 992 đến 1199px | 3 cột |
| 3 | 2.6. Bộ lọc từ 3 ô trở lên trên điện thoại | Hiện ô đầu và nút "Bộ lọc", bấm để mở tại chỗ |
| 4 | 2.7. Xoay điện thoại làm mất chữ đang nhập | `App.vue` luôn khai báo `component-size`: `large` dưới 768px, còn lại `middle` |
| 5 | 2.8. Phân trang trên điện thoại | Gọn "1 / 23", chữ 16px |
| 6 | 5.13. Lỗi đã hiện tại chỗ có hiện thêm toast không | Không. Khối lỗi hiện câu báo của backend. 401, 403 vẫn xử lý như cũ |
| 7 | 5.14. Lỗi 5xx | `handleError` gọi thêm `reportError` để ghi về hệ thống. 4xx không gửi |
| 8 | 5.14d. Gửi lỗi của app về đâu | API backend nếu backend đã có hệ thống log, chưa có thì GlitchTip tự cài |
| 9 | 6.2 tới 6.7. Sửa cây thư mục | Đã sửa trong cây (bỏ 6.5, không vẽ lại hình) |
| 10 | 7. Danh sách file chép | Bảng 7.1 tới 7.4, đã bỏ phần sinh token |
| 11 | Màu | Xem "Màu" ở cuối mục 5 |
| 12 | Luật ESLint | Gộp một bảng ở mục 6. Bỏ 2 luật thành quy ước trong skill. Tắt luật phải ghi lý do |
| 13 | Backend | Giữ như omni-chanel, không cần hỏi 6 câu ở 5.8 |
| 14 | Kế hoạch | 6 giai đoạn, xem "Kế hoạch thực hiện" ở mục 7 |

Chưa kiểm tra được: điện thoại thật, backend thật (dùng backend giả kiểu omni-chanel), biểu đồ và bảng phân quyền trên màn nhỏ.

## 1. Thư viện UI

**Trạng thái:** chốt

- Dùng antdv-next (MIT, bản đã thử: 1.9.0, demo v4 chạy đúng trên bản này).
- Rủi ro: thư viện mới khoảng 1 năm, cộng đồng còn nhỏ, phụ thuộc nhiều vào một người đóng góp chính.
- Đề xuất giảm rủi ro (pending):
  - Khóa đúng phiên bản antdv-next bằng `--save-exact` (đã đưa vào bộ lệnh mục 7).
  - Bọc gần như toàn bộ component thành `Base*` (người dùng yêu cầu 29/12/2026). Danh sách ở mục 6, chốt 29/12/2026.

## 2. Responsive

**Trạng thái:** chốt theo demo v4 (28/12/2026), mở file [demo-responsive-v4.html](demo-responsive-v4.html) để xem

Yêu cầu: không đổi giao diện hoặc cách thao tác quá nhiều so với máy tính, nhưng phải thao tác được.

Các bản đã thử:

| Bản | Cách làm | Kết quả |
|---|---|---|
| B (demo v1, v2) | Bảng chuyển thành thẻ | Không chọn: thay đổi quá nhiều |
| Giữ nguyên bảng (demo v3) | Vẫn là bảng, bộ lọc, phân trang, popup như máy tính. Ghim cột tên và nút thao tác, phóng to vùng bấm | Không chọn: chưa ổn |
| Thu cột phụ (demo v4) | Vẫn là bảng, chỉ giữ cột chính. Bấm vào dòng để xem các cột còn lại | **Chốt** |

Cỡ màn (theo mốc có sẵn của antdv-next):

| Cỡ màn | Menu trái | Bảng danh sách | Form |
|---|---|---|---|
| Từ 1200px | Luôn hiện | Đủ cột | 3 cột |
| 992 đến 1199px | Luôn hiện (đổi 30/12/2026) | Đủ cột | 2 cột |
| 768 đến 991px | Ẩn, mở bằng nút ☰ | Thu bớt cột phụ | 2 cột |
| Dưới 768px | Ẩn, mở bằng nút ☰ | Tên, trạng thái, thao tác | 1 cột |

Tailwind mặc định dùng mốc khác (`lg` 1024px, `xl` 1280px). Phải khai báo lại 5 mốc trong `tokens.json` (576, 768, 992, 1200, 1600px) để class `lg:`, `xl:` khớp với antdv-next. Đã thử, script sinh CSS nhận luôn.

Theo loại màn:

| Loại màn | Cách làm trên màn nhỏ |
|---|---|
| Danh sách (3 đến 7 cột) | Cột phụ khai báo `responsive`, `BaseTable` tự đưa vào phần mở rộng của dòng |
| Báo cáo nhiều cột (12 cột) | Vuốt ngang, ghim cột đầu. Ở 1440px cũng đã phải cuộn |
| Chi tiết | `ADescriptions` đổi số cột theo cỡ màn |
| Form, popup | Một cột, chỉ cuộn phần nội dung |
| Nhiều bước | `ASteps` tự chuyển dọc trên màn nhỏ |
| Biểu đồ, bảng phân quyền | Chưa thử |

Cách khai báo cột: cột phụ thêm `responsive`, cột chính thì không. `BaseTable` tự gom các cột đang bị ẩn vào phần mở rộng của dòng.

```ts
const columns = [
  { title: 'Tên chiến dịch', dataIndex: 'name', key: 'name' }, // cột chính, luôn hiện
  { title: 'Mã', dataIndex: 'code', key: 'code', responsive: ['md'] }, // hiện từ 768px
  { title: 'Brandname', dataIndex: 'brand', key: 'brand', responsive: ['lg'] }, // hiện từ 992px
]

// Trong BaseTable.vue
const screens = useBreakpoint()
const hiddenColumns = computed(() =>
  props.columns.filter((col) => col.responsive && !col.responsive.some((bp) => screens.value?.[bp])),
)
```

Bấm nút thao tác trong dòng không được làm dòng mở ra (chặn bằng `@click.stop`).

Những điểm cản thao tác phải xử lý:

| Vấn đề | Cách xử lý |
|---|---|
| `ADropdown` mặc định mở khi rê chuột, màn cảm ứng không dùng được | Đặt `:trigger="['click']"` |
| Nội dung chỉ hiện trong `title` hoặc tooltip (portal cũ có khoảng 50 file) | Cho chữ xuống dòng, hoặc bấm mới hiện |
| Nút quá nhỏ (WCAG: tối thiểu 24px, mức tốt 44px) | Tăng cỡ một chỗ trong `App.vue` qua `AConfigProvider` |
| iPhone tự phóng to trang khi ô nhập có chữ dưới 16px | `component-size="large"` cho chữ 16px |
| Bảng báo cáo: vuốt ngang thì mất tên dòng và nút thao tác | Cột tên `fixed: 'start'`, cột thao tác `fixed: 'end'`, đặt `scroll.x` |
| Form dài đẩy nút Lưu ra ngoài màn hình | Popup giới hạn chiều cao, chỉ cuộn phần nội dung |
| Chọn khoảng ngày rộng 576px, bị tràn | Tách thành hai ô "Từ ngày" và "Đến ngày" |
| Chọn ngày kèm giờ rộng 401px, bị tràn | Tách thành ô ngày và ô giờ |

Khung trang (chốt 30/12/2026, đã thử trong bản thử):

![Màn 2560px có khuôn và không có khuôn](khuon-noi-dung.png)

![Chỉ phần nội dung cuộn, thanh trên và menu đứng yên](khung-cuon.png)

| Số | Quy định | Chi tiết |
|---|---|---|
| 2.9a | Nội dung nằm trong khuôn rộng tối đa 1600px, canh giữa phần bên phải menu | Áp dụng cho mọi màn. Menu và thanh trên không nằm trong khuôn. 1600px là mốc `2xl` trong `tokens.json` |
| 2.9b | Lề trong đặt ở khuôn: 16px, từ 768px là 24px | `PageList`, `PageForm` và màn hình không tự đặt lề ngoài |
| 2.9c | Báo cáo nhiều cột cũng nằm trong khuôn | Có màn thật sự cần rộng hơn thì mới thêm tùy chọn cho riêng màn đó |
| 2.10a | Chỉ phần nội dung cuộn, thanh trên và menu trái đứng yên | Menu dài thì tự cuộn riêng |
| 2.10b | Sang màn khác thì về đầu trang, chỉ đổi query (số trang, bộ lọc) thì giữ chỗ cuộn | Vue Router chỉ tự làm khi cả trang cuộn, nên `LayoutAdmin` phải tự làm |

Tất cả nằm trong `LayoutAdmin.vue`, màn hình không phải viết gì:

```vue
<script setup lang="ts">
const route = useRoute();
const contentRef = useTemplateRef('contentRef');

watch(
  () => route.path,
  () => contentRef.value?.scrollTo(0, 0),
  { flush: 'post' },
);
</script>

<template>
  <div class="flex h-dvh">
    <aside class="hidden w-56 shrink-0 overflow-y-auto xl:block">...</aside>
    <div class="flex min-w-0 flex-1 flex-col">
      <header class="h-14 shrink-0">...</header>
      <main ref="contentRef" class="min-h-0 flex-1 overflow-y-auto">
        <div class="mx-auto w-full max-w-(--breakpoint-2xl) p-4 md:p-6"><RouterView /></div>
      </main>
    </div>
  </div>
</template>
```

- Đã thử từ 360 đến 2560px: thanh trên và menu không xê dịch, không tràn ngang, danh sách của ô chọn đi theo ô khi cuộn, popup đang mở thì nội dung phía sau không cuộn.
- Điểm yếu: bấm Back về đầu trang, không về chỗ đang cuộn dở. Cần thì viết thêm phần nhớ vị trí.
- Khi đo số cột phải để hiện thanh cuộn thật. Trình duyệt giả lập ẩn thanh cuộn nên khung rộng hơn thực tế.
- Tham khảo: [TailAdmin](https://vue-demo.tailadmin.com/profile) dùng khuôn 1536px, lề trong 16px và 24px (đo ngày 30/12/2026).

Chia việc giữa Tailwind và antd (chốt 30/12/2026): Tailwind là chính, antd chỉ dùng ở chỗ antd làm sẵn mà Tailwind không làm được.

| Số | Việc | Dùng | Cách viết |
|---|---|---|---|
| 2.11a | Khung trang, menu, khuôn nội dung | Tailwind | `xl:block`, `max-w-(--breakpoint-2xl)` |
| 2.11b | Lưới dashboard | Tailwind | `grid grid-cols-2 lg:grid-cols-4` |
| 2.11c | Form, bộ lọc | Tailwind | `@container` với `@lg:`, `@3xl:`, có sẵn trong `PageForm`, `BaseFilter` |
| 2.11d | Ẩn hiện, khoảng cách theo màn hình | Tailwind | `max-md:hidden`, `p-4 md:p-6` |
| 2.11e | Ẩn cột phụ của bảng, bấm dòng để xem | antd | `responsive` của cột trong `Table` |
| 2.11f | Trang chi tiết đổi số cột | antd | `Descriptions :column` |
| 2.11g | Phân trang gọn, cỡ ô nhập trên điện thoại | antd | `useScreen()`, bọc `useBreakpoint` |
| 2.11h | Menu trượt trên màn nhỏ | antd | `Drawer` |

- Không dùng `Row`/`Col` của antd để chia bố cục. Đây là quy ước, không chặn bằng ESLint.
- Mốc màn hình theo antd (576, 768, 992, 1200, 1600px). Bỏ qua mốc `xxxl` 1920px mới có ở antdv-next 1.9.0, vì khuôn nội dung dừng ở 1600px.
- Lý do không dùng lưới antd: `Col`, `Row`, `useBreakpoint` chỉ chia theo độ rộng màn hình, không có phần nào co theo khung chứa (đã đọc source antdv-next 1.9.0). Form trong popup 520px vẫn bị chia 2, 3 cột.
- Các mẫu admin khác: Ant Design Pro (`QueryFilter`) đo độ rộng khung bằng JS, shadcn-vue dùng `@container`. vben admin và TailAdmin chia theo màn hình nên form trong popup phải sửa tay.
- Không đặt `@container` lên phần tử co theo nội dung (con của flex có `w-fit`, `Form` kiểu `inline`, bên trong `Space`), vì độ rộng sẽ về 0. Đặt lên khối có độ rộng xác định.
- Thứ tự `@layer` khai báo ở dòng đầu `main.css`. Không nạp CSS nào trước `main.css`, nếu không CSS gốc của Tailwind sẽ đè nút, ô nhập của antd. Mỗi lần nâng cấp thì xem lại nút chính.
- Nguồn: source antdv-next 1.9.0 (`grid/style/index.js`, `_util/responsiveObserver.js`, `form/Form.d.ts`), [Tailwind responsive](https://tailwindcss.com/docs/responsive-design), [ProComponents QueryFilter](https://github.com/ant-design/pro-components/blob/master/src/form/layouts/QueryFilter/index.tsx), [vben form](https://github.com/vbenjs/vue-vben-admin/blob/main/packages/@core/ui-kit/form-ui/src/form-render/form.vue), [TailAdmin Vue](https://github.com/TailAdmin/vue-tailwind-admin-dashboard).

Còn thiếu: chưa kiểm tra trên điện thoại thật, nhất là lúc bàn phím bật lên.

## 3. Validate

**Trạng thái:** chốt (28/12/2026)

Dùng VeeValidate + Yup, các gói cần cài (`vee-validate`, `@vee-validate/yup`, `yup`).

Quy tắc:

- Luật của mỗi form đặt trong `schemas/<tên>Schema.ts`, bọc bằng `toTypedSchema` như trang đăng nhập của vue-3-base.
- Luật dùng chung (email, mật khẩu, số điện thoại...) đặt trong `utils/validators.ts`, regex lấy từ `constants/regex.ts`.
- Ô nhập `Base*` tự gọi `useField` theo `name`. Màn hình chỉ truyền `name` và `label`, không tự xử lý lỗi.
- `AFormItem` chỉ để hiện nhãn và lỗi (`validate-status`, `help`). Không dùng `rules` của `AForm`, để tránh có hai hệ validate.
- Gửi form bằng `handleSubmit` của VeeValidate.
- Lỗi theo từng ô do backend trả về thì gán bằng `setErrors`.

Đã thử trong demo: 5 ô nhập (chữ, chọn một, chọn danh sách, ngày giờ, nhiều dòng) báo lỗi đúng và lưu được. Đã thử cả với `toTypedSchema`, kiểu dữ liệu và báo lỗi đều đúng.

## 4. Phân quyền

**Trạng thái:** chốt (29/12/2026)

Đã chốt:

- Đây là base riêng, phân quyền thiết kế riêng, không theo portal cũ.
- Quyền động: backend quyết định người dùng có quyền gì. FE không gắn quyền theo vai trò hay loại tài khoản.
- Một file hằng số khai báo key quyền, value là chuỗi quyền đúng như backend lưu.

### File hằng số: `src/constants/permission.ts` (chép từ vue-3-base)

```ts
export const PERMISSION = {
  // key dùng trong code   // chuỗi backend lưu
  USER_VIEW: 'user.view',
  USER_CREATE: 'user.create',
} as const;

export type Permission = (typeof PERMISSION)[keyof typeof PERMISSION];
```

Backend đổi chuỗi thì chỉ sửa value ở file này. Các chuỗi hiện có là mẫu, thay bằng danh sách thật của backend.

### Luồng chạy

1. Đăng nhập xong, backend trả `permissions: string[]`, lưu vào `userStore`.
2. Tải lại trang thì `router/index.ts` chờ `useAuth().me` lấy quyền mới nhất rồi mới cho vào trang. `me()` lỗi vì 5xx hoặc mất mạng thì báo lỗi, dùng tạm quyền đang lưu (giống omni-chanel), lần chuyển trang sau gọi lại (chốt 30/12/2026). Backend vẫn là nơi chặn thật.
3. API trả 403 thì gọi lại `me()` để cập nhật quyền, rồi báo không có quyền. Mỗi lúc chỉ một lần gọi, và 403 của chính `me()` thì không gọi lại.
4. `me()` không được bị hủy khi chuyển trang, khai báo `keepOnRouteChange: true` (đã thử). Request đọc dùng chung ở layout, ví dụ chuông thông báo, cũng khai báo như vậy.
5. Trong lúc chờ `me()` lần đầu thì hiện màn chờ bằng `BaseSpin fullscreen`, không để trang trắng (5.12f).

### Cách dùng

| Chỗ dùng | Cách viết | Không có quyền |
|---|---|---|
| Nút, tab, khối nội dung | `v-if="checkPermissions(PERMISSION.PRODUCT_CREATE)"` | Ẩn |
| Menu | `permission` trong khai báo menu | Ẩn |
| Route | `meta: { permission: PERMISSION.USER_VIEW }` | Sang trang 403 |

- Chỉ có một hàm: `checkPermissions(keys, acceptAll = false)` trong `utils/permission.ts`. Truyền mảng là có một trong các quyền là đủ, cần đủ tất cả thì truyền `true`.
- Nút, menu, route đều gọi hàm này. Bỏ `hasPermission` trong `userStore`, store chỉ giữ danh sách quyền.
- Hàm chỉ nhận mã có trong `PERMISSION`, gõ sai là type-check báo lỗi.
- Điều kiện trạng thái nghiệp vụ viết riêng, không trộn với quyền. Backend vẫn phải kiểm tra quyền ở API.
- Màn phân quyền (tick chọn quyền cho nhóm) lấy danh sách quyền từ API, không lấy từ file hằng số.

Hai việc khác nhau, chạy ở hai thời điểm:

| Lúc | Việc | Trong vue-3-base |
|---|---|---|
| Mỗi lần đổi route | Đóng toast, hủy request cũ, kiểm tra đăng nhập và quyền đang lưu. Không gọi API | Đã có đóng toast và hủy request. Kiểm tra đăng nhập, quyền đang bị comment, sẽ bật lại |
| Mở app hoặc F5, chỉ một lần | Gọi `me()` lấy quyền mới nhất | Có hàm `me()` nhưng chưa nơi nào gọi. omni-chanel làm việc này trong `main.ts` |

### Khi chép từ vue-3-base

| File | Sửa gì |
|---|---|
| `constants/permission.ts` | Bỏ `RolePermissions` (gắn cứng quyền theo vai trò, hiện không nơi nào dùng), sửa ghi chú nhắc tới `v-permission` |
| `constants/user.ts` | Bỏ `USER_ROLE`, `USER_ROLE_LABELS` (hiện không nơi nào dùng) |
| `utils/permission.ts` | Giữ `checkPermissions`, tự kiểm tra trên `userStore.permissions`, chỉ nhận kiểu `Permission` |
| `store/userStore.ts` | Bỏ `hasPermission` |
| `router/` | Bật lại phần chặn route đang bị comment |

## 5. Các thư viện còn lại

**Trạng thái:** chốt (29/12/2026)

| Nhóm | Đề xuất |
|---|---|
| Nền | Vue 3, TypeScript, Vite, Vue Router, Pinia |
| CSS | Tailwind 4 |
| Gọi API | axios |
| Ngày giờ | **Chốt:** dayjs, thay moment |
| Toast | vue-sonner 2.1.0 (chốt 30/12/2026, thay `message` của antdv-next), gọi qua `useToast()` |
| Biểu đồ | **Chốt:** ApexCharts + `vue3-apexcharts`. Khóa đúng `apexcharts@4.7.0` và `vue3-apexcharts@1.8.0`, hai bản MIT cuối cùng (miễn phí, không giới hạn doanh thu). Không nâng lên 5.x và 1.9 trở đi: đã đổi giấy phép, chỉ miễn phí khi công ty, tính cả công ty mẹ, dưới 2 triệu USD/năm |
| Soạn thảo văn bản | Chỉ thêm khi màn hình cần |
| Icon | **Chốt:** Tabler (`@tabler/icons-vue`), gọi qua `BaseIcon` |
| Không dùng | Element Plus và icon của nó |

### Ngày giờ: dayjs (chốt 28/12/2026)

- Bật 2 plugin `customParseFormat` và `utc`, kèm tiếng Việt, trong một file chung `src/utils/dayjs.ts`. Chưa cần plugin `timezone`.
- Màn hình chỉ import từ file chung. ESLint chặn import thẳng từ `dayjs` (bảng luật import ở mục 6).
- Hàm dùng chung: `formatDate`, `formatDateTime`, `toStartOfDay`, `toEndOfDay` (cố định +7).
- Quy tắc cho AI: dayjs không sửa biến gốc, phải viết `a = a.add(1, 'day')`.
- Lý do: antdv-next dùng sẵn dayjs. Đã chạy thử các kiểu xử lý ngày của portal cũ, kết quả khớp moment khi có 2 plugin.

### Tắt đăng nhập khi chạy dev (30/12/2026)

- `.env.development` có `VITE_AUTH_DISABLED=true`: vào thẳng màn hình, không cần đăng nhập, coi như có mọi quyền. Dùng để xem giao diện khi chưa có backend.
- Cờ đọc ở `constants/app.ts`: `IS_AUTH_DISABLED = import.meta.env.DEV && VITE_AUTH_DISABLED === 'true'`. Bản build (`npm run build`) luôn bắt đăng nhập dù `.env` ghi gì.
- Chỉ 2 chỗ đọc cờ: router (bỏ kiểm tra đăng nhập và quyền), `userStore.hasPermission` (trả về có quyền).
- Màn nào gọi API thật thì backend vẫn có thể trả 401 vì không có token. Muốn chạy với backend thì đặt `VITE_AUTH_DISABLED=false`.
- Kiểu của các biến `VITE_*` khai báo trong `src/env.d.ts`.

### Toast: vue-sonner (chốt 30/12/2026)

Đổi từ `message` của antdv-next sang vue-sonner. So sánh với vue-toastification (gói Omni đang dùng):

| Số | Tiêu chí | vue-toastification | vue-sonner (chọn) |
|---|---|---|---|
| 1 | Bản cho Vue 3 | `2.0.0-rc.5`, bản thử nghiệm từ 10/2021 | `2.1.0`, bản chính thức |
| 2 | Cập nhật cuối | 05/2022 | 12/2026 |
| 3 | Lượt tải tuần 22–28/12/2026 | ~206 nghìn | ~3,7 triệu |
| 4 | Có sẵn | Kéo để đóng | `toast.promise()`, nút hành động, chồng gọn, vuốt để đóng |

Cách dùng (cách 3: một component gốc và một hàm, giống PrimeVue, Nuxt UI):

- Màn hình, `useApi`, router, `reportError` chỉ gọi `useToast()` (`success`, `error`, `warning`, `info`, `closeAll`), không import thẳng `vue-sonner`. Đổi thư viện chỉ sửa `useToast.ts` và `AppToast.vue`.
- Giao diện từng toast là `components/base/BaseToast.vue` (chốt 30/12/2026): nền trắng, viền nhạt, bóng, icon màu theo loại (thành công, lỗi, cảnh báo, thông tin), nút đóng bên trong. `useToast` gọi `toast.custom(BaseToast, { componentProps: { type, message } })`. Không dùng `rich-colors` của vue-sonner (tô cả khối màu, nhìn nặng).
- `AppToast.vue` đặt một lần trong `App.vue`: `<Toaster position="top-center" :visible-toasts="3" />`. vue-sonner chỉ lo vị trí, hiệu ứng, vuốt để đóng.
- Mọi toast hiện 3 giây (`TOAST_DURATION`), kể cả toast có mã lỗi của `reportError`. Rê chuột lên thì dừng đếm.
- `main.ts` import `vue-sonner/style.css` trước `main.css`.
- Màu: `BaseToast` dùng class Tailwind của portal (`bg-surface`, `text-success`...), đổi màu trong `main.css` thì toast đổi theo.
- `duration` trong `useToast` tính bằng giây (`TOAST_DURATION = 3`), bên trong đổi ra mili giây cho vue-sonner.
- Cùng câu thì dùng chung `id`, toast mới thay toast cũ, không hiện chồng.
- `keepOnRouteChange`: code riêng của base, đổi route thì đóng các toast không đánh dấu.
- Đã thử: 32 trường hợp với backend giả đúng hết, màu thành công, cảnh báo, lỗi đúng bộ màu.

### Màu (chốt 30/12/2026)

| Số | Nội dung | Đã chốt |
|---|---|---|
| A1 | Khai báo ở đâu | Chỉ trong `@theme static` của `assets/styles/main.css`, viết hex. `assets/styles/antdTheme.ts` đọc lại bằng `getComputedStyle` để đưa vào antd. Không dùng `tokens.json` và script sinh token |
| A2 | Bộ màu | Slate & Cobalt |
| A3 | Màu rê chuột nút chính | `#1e3a8a`, đậm hơn màu chính |
| A4 | Viền ô nhập | Giữ mặc định của antd. Màu `border` chỉ dùng cho kẻ bảng, viền card |
| A5 | Màu phụ | Chưa có, màn nào cần thì bổ sung |
| A6 | Tên biến | Theo công dụng |

| Biến Tailwind | Mã | Token antd |
|---|---|---|
| `body` | #f8fafc | `colorBgLayout` |
| `surface` | #ffffff | `colorBgContainer` |
| `border` | #e2e8f0 | `colorBorderSecondary` |
| `primary` | #1e40af | `colorPrimary`, `colorLink` |
| `primary-hover` | #1e3a8a | `colorPrimaryHover`, `colorLinkHover` |
| `primary-text` | #0f172a | `colorText` |
| `secondary-text` | #475569 | `colorTextSecondary` |
| `success`, `success-bg` | #0f766e, #ccfbf1 | `colorSuccess`, `colorSuccessBg` |
| `warning`, `warning-bg` | #b45309, #fef3c7 | `colorWarning`, `colorWarningBg` |
| `error`, `error-bg` | #b91c1c, #fee2e2 | `colorError`, `colorErrorBg` |

Lưu ý: phải có `static`, nếu không Tailwind chỉ xuất biến có class dùng và antd đọc ra chuỗi rỗng. Phải đặt cả `colorLink`, nếu không link vẫn màu xanh mặc định của antd.

## 6. Cấu trúc thư mục

**Trạng thái:** chốt (28/12/2026)

Chia theo loại file, giữ đúng cách của vue-3-base: màn hình trong `views/`, gọi API trong `services/`, logic trong `composables/`...

### Cây thư mục

![Cây thư mục base-portal, lấy màn Sản phẩm làm ví dụ](cay-thu-muc.png)

Hình trên là bản rút gọn, sửa trong `cay-thu-muc.html` rồi chụp lại. Danh sách file đầy đủ ở dưới. Video giải thích: `video-luong-code.mp4`.

Ký hiệu: `[có]` chép nguyên từ vue-3-base · `[sửa]` chép rồi sửa nội dung · `[chuyển]` chép nhưng đặt ở chỗ khác · `[mới]` viết mới. Các file `[mới]` là ví dụ, tạo khi cần tới.

```text
src/
├─ main.ts                          [sửa]     Khởi tạo app, gắn Pinia, router
├─ App.vue                          [sửa]     StyleProvider, AConfigProvider: theme, tiếng Việt, vòng xoay
│
├─ views/                           MÀN HÌNH và component riêng của từng màn
│  ├─ auth/
│  │  └─ LoginView.vue              [sửa]
│  ├─ app/
│  │  ├─ dashboard/DashboardView.vue [sửa]    Thư mục riêng, card và chart của dashboard đặt cùng chỗ
│  │  └─ product/                   Màn mẫu CRUD, chỉ có ở môi trường dev
│  │     ├─ ProductListView.vue     [chuyển]  Danh sách, lọc, phân trang
│  │     ├─ ProductDetailView.vue   [mới]     Xem chi tiết
│  │     ├─ ProductCreateView.vue   [mới]     Thêm, dùng ProductForm
│  │     ├─ ProductEditView.vue     [mới]     Sửa, tải dữ liệu rồi đưa vào ProductForm
│  │     ├─ product.constant.ts     [mới]     Cột bảng, bộ lọc ban đầu của màn
│  │     └─ components/             Component riêng của product
│  │        └─ ProductForm.vue      [mới]     Ô nhập và validate, dùng chung cho thêm và sửa
│  └─ error/
│     ├─ ErrorForbidden403.vue      [có]
│     └─ ErrorNotFound404.vue       [có]
│
├─ components/
│  ├─ base/                         Bọc antdv-next, màn hình chỉ dùng Base*
│  │  │                             -- Nút, icon
│  │  ├─ BaseButton.vue             [sửa]
│  │  ├─ BaseIcon.vue               [mới]     Icon theo 4 cỡ của hệ thống
│  │  │                             -- Nhập liệu, nối VeeValidate
│  │  ├─ BaseInput.vue              [sửa]
│  │  ├─ BasePassword.vue           [mới]
│  │  ├─ BaseTextarea.vue           [mới]
│  │  ├─ BaseInputNumber.vue        [mới]
│  │  ├─ BaseSelect.vue             [mới]     Chọn một hoặc nhiều, có tìm kiếm
│  │  ├─ BaseTreeSelect.vue         [mới]
│  │  ├─ BaseCheckbox.vue           [mới]
│  │  ├─ BaseCheckboxGroup.vue      [mới]
│  │  ├─ BaseRadioGroup.vue         [mới]
│  │  ├─ BaseSwitch.vue             [mới]
│  │  ├─ BaseDatePicker.vue         [mới]     Một ngày
│  │  ├─ BaseDateRange.vue          [mới]     Hai ô Từ ngày, Đến ngày
│  │  ├─ BaseDateTime.vue           [mới]     Ô ngày và ô giờ
│  │  ├─ BaseTimePicker.vue         [mới]
│  │  ├─ BaseUpload.vue             [mới]
│  │  │                             -- Hiển thị dữ liệu
│  │  ├─ BaseTable.vue              [mới]     Bảng, phân trang, thu cột phụ. Tự hiện khung xám, phủ mờ, lỗi
│  │  ├─ BaseFilter.vue             [mới]     Khung bộ lọc
│  │  ├─ BasePagination.vue         [mới]     Phân trang khi không dùng bảng
│  │  ├─ BaseChart.vue              [mới]     Bọc ApexCharts
│  │  ├─ BaseCard.vue               [mới]     Khối nội dung, chart. Tự hiện khung xám, phủ mờ, lỗi
│  │  ├─ BaseDescriptions.vue       [mới]     Khối thông tin chi tiết
│  │  ├─ BaseTag.vue                [mới]
│  │  ├─ BaseBadge.vue              [mới]
│  │  ├─ BaseAvatar.vue             [mới]
│  │  ├─ BaseImage.vue              [mới]
│  │  ├─ BaseCollapse.vue           [mới]
│  │  ├─ BaseTimeline.vue           [mới]     Lịch sử xử lý
│  │  ├─ BaseTree.vue               [mới]     Cây quyền
│  │  ├─ BaseEmpty.vue              [mới]
│  │  ├─ BaseError.vue              [mới]     Không tải được dữ liệu, nút Thử lại
│  │  ├─ BaseProgress.vue           [mới]
│  │  ├─ BaseStatistic.vue          [mới]
│  │  │                             -- Điều hướng
│  │  ├─ BaseTabs.vue               [mới]
│  │  ├─ BaseSteps.vue              [mới]
│  │  ├─ BaseBreadcrumb.vue         [mới]
│  │  ├─ BaseDropdown.vue           [mới]
│  │  ├─ BaseMenu.vue               [mới]
│  │  │                             -- Popup, thông báo
│  │  ├─ BaseModal.vue              [mới]     Khung popup: tiêu đề, nội dung, hai nút
│  │  ├─ BaseDrawer.vue             [mới]
│  │  ├─ BaseTooltip.vue            [mới]
│  │  ├─ BasePopover.vue            [mới]
│  │  ├─ BaseAlert.vue              [mới]
│  │  │                             -- Đang tải
│  │  ├─ BaseSpin.vue               [mới]     Phủ mờ một vùng hoặc toàn trang
│  │  ├─ BaseToast.vue              [mới]     Giao diện một toast, useToast hiện qua vue-sonner
│  │  ├─ BaseSkeleton.vue           [mới]     Một thanh, một ô hoặc một khối xám
│  │  └─ BaseLoadingIcon.vue        [mới]     Hình vòng xoay dùng chung
│  ├─ common/                       Ghép từ base, dùng nhiều màn
│  │  ├─ PageHeader.vue             [mới]     Tiêu đề trang và nút bên phải
│  │  ├─ PageList.vue               [mới]     Khung màn danh sách: tiêu đề, nút, bộ lọc, bảng
│  │  ├─ PageForm.vue               [mới]     Khung màn thêm, sửa: tiêu đề, ô nhập, nút Hủy và Lưu
│  │  ├─ SkeletonTable.vue          [mới]     Các dòng xám, dùng trong BaseTable
│  │  ├─ SkeletonForm.vue           [mới]     Các ô xám, dùng trong PageForm
│  │  ├─ ModalConfirm.vue           [mới]     Câu hỏi, nút Hủy và Đồng ý
│  │  ├─ ModalDelete.vue            [mới]     Có sẵn câu hỏi xóa, nút đỏ
│  │  └─ ModalReason.vue            [mới]     Có ô nhập lý do
│  └─ layouts/
│     ├─ LayoutAdmin.vue            [sửa]     Trang sau đăng nhập: menu, thanh trên, khuôn nội dung, vùng cuộn
│     ├─ LayoutAuth.vue             [sửa]     Trang đăng nhập
│     ├─ AppHeader.vue              [mới]     Tên người dùng, đăng xuất
│     ├─ AppSidebar.vue             [mới]     Menu, ẩn mục không có quyền
│     ├─ AppToast.vue               [mới]     <Toaster> của vue-sonner, đặt một lần trong App.vue
│
├─ services/                        GỌI API, mỗi tính năng một file
│  ├─ authService.ts                [sửa]     login, me, logout; gọi useApi() trong hàm
│  └─ productService.ts             [sửa]
│
├─ composables/                     LOGIC có ref, computed
│  ├─ useApi.ts                     [sửa]     Axios, token, bắt lỗi chung
│  ├─ useAsync.ts                   [sửa]     loading / error / data, run trả { success, data }
│  ├─ useToast.ts                   [sửa]     Thông báo
│  ├─ useAuth.ts                    [sửa]     Lấy lại quyền khi gặp 403
│  └─ useProduct.ts                 [sửa]     list, detail, create, update, remove
│
├─ schemas/                         LUẬT VALIDATE của form
│  ├─ authSchema.ts                 [mới]     Tách từ LoginView
│  └─ productSchema.ts              [mới]
│
├─ router/
│  ├─ index.ts                      [sửa]     Chặn đăng nhập, chặn quyền
│  ├─ admin.ts                      [sửa]     Route sau đăng nhập
│  └─ auth.ts                       [sửa]     Route đăng nhập, đổi sang import()
│
├─ store/
│  ├─ userStore.ts                  [sửa]     Người dùng, token, quyền
│  └─ appStore.ts                   [mới]     Đóng mở menu
│
├─ constants/
│  ├─ app.ts                        [sửa]     Tên app, số dòng mỗi trang, định dạng ngày
│  ├─ apiUrl.ts                     [mới]     Đường dẫn API
│  ├─ permission.ts                 [sửa]     Key quyền → chuỗi backend lưu
│  ├─ router.ts                     [sửa]     ROUTE_NAME, ROUTE_PATH
│  ├─ storage, regex               [có]
│  └─ text, apiErrorCode, httpStatus  [sửa]   Câu báo lỗi, mã lỗi riêng của app, thêm 413
│
├─ types/                           KIỂU DỮ LIỆU
│  ├─ user.ts                       [sửa]
│  ├─ product.ts                    [mới]     Tách từ productService
│  ├─ common.ts                     [mới]     PageParams, PageResult<T>, SelectOption
│  ├─ router.d.ts                   [mới]     Khai báo meta: title, permission
│  ├─ toast.ts                      [sửa]
│  └─ apiError.ts, axios.d.ts       [sửa]     ApiError.is(), skipError, showSuccess
│
├─ utils/
│  ├─ dayjs.ts                      [mới]     Bật plugin, tiếng Việt
│  ├─ reportError.ts                [mới]     Bắt lỗi chung của app, mã lỗi (5.14)
│  ├─ date.ts                       [mới]     formatDate, toStartOfDay, toEndOfDay
│  ├─ format.ts                     [mới]     formatNumber, formatMoney
│  ├─ download.ts                   [mới]     Tải file xuất từ API
│  ├─ token.ts                      [mới]     Đọc thông tin người dùng trong JWT
│  ├─ permission.ts                 [sửa]     checkPermissions, hàm kiểm tra quyền duy nhất
│  └─ validators.ts                 [sửa]     Luật Yup dùng chung, thêm số điện thoại
│
└─ assets/
   ├─ icons/index.ts                [sửa]     Đổi sang icon Tabler
   └─ styles/                       main.css [sửa] (khai báo màu), antdTheme.ts [mới] (đọc màu từ main.css), utilities/scrollbar.css [có]
```

### Đặt gì ở đâu

| Thư mục | Đặt vào đây | Không đặt vào đây |
|---|---|---|
| `views/` | Màn hình gắn với route (đuôi `View`), component và hằng số riêng của tính năng | Gọi service trực tiếp |
| `components/base/` | Component không biết nghiệp vụ, nhận dữ liệu qua props | Gọi API, đọc store |
| `components/common/` | Component ghép từ `Base*`, dùng nhiều màn | Gọi API, câu chữ của riêng một tính năng |
| `services/` | Hàm gọi API | `ref`, toast, điều hướng |
| `composables/` | Logic có `ref`, `computed` | Giao diện |
| `schemas/` | Luật Yup của từng form | Luật dùng chung (để trong `utils/validators.ts`) |
| `store/` | Trạng thái nhiều màn cùng cần | Dữ liệu của một màn |
| `constants/` | Hằng số, mã quyền, tên route | Giá trị thay đổi lúc chạy |
| `types/` | Kiểu dữ liệu, khai báo `.d.ts` | Hàm |
| `utils/` | Hàm nhỏ: định dạng, kiểm tra | Hàm gọi API, logic có `ref` |

### Quy tắc

1. **Một tính năng dùng chung một tên gốc** ở mọi thư mục: `productService.ts`, `useProduct.ts`, `productSchema.ts`, `types/product.ts`, `views/app/product/`. Tìm theo tên là ra đủ file.
2. **Luồng gọi API:** view → `use<Tên>` → `useAsync` → service → `useApi`. View và component không gọi service trực tiếp.
3. **Import luôn dùng `@/`**, trừ file cùng thư mục.
4. **Route tải view và layout bằng `() => import(...)`** để trang đầu nhẹ và tránh vòng lặp import giữa `useApi` và `router`.
5. **Service gọi `useApi()` bên trong hàm**, không gọi ở đầu file.
6. **Mỗi file .vue dưới 300 dòng**, dài hơn thì tách component.

Đặt tên theo ESLint của vue-3-base: thư mục kebab-case, file `.vue` PascalCase, file `.ts` camelCase.

Chặn import sai bằng `no-restricted-imports` của ESLint (đã thử trên file `.ts` và `.vue`, chặn đúng):

Bảng duy nhất cho mọi luật chặn bằng ESLint (gộp 30/12/2026, các mục khác chỉ dẫn về đây):

| Số | Nơi áp dụng | Cấm | Dùng thay |
|---|---|---|---|
| 1 | Mọi nơi, trừ `utils/dayjs.ts` | `dayjs` | `@/utils/dayjs` |
| 2 | `views/`, `components/` | `@/services/**`, `@/composables/useApi`, `axios` | Composable tính năng, ví dụ `useProduct` |
| 3 | `components/base/` | `@/services/**`, `@/store/**`, `@/views/**`, `@/components/common/**`, trừ `@/components/common/SkeletonTable.vue` | Nhận dữ liệu qua props |
| 4 | Mọi nơi, trừ `BaseIcon` | `@tabler/icons-vue`, `@antdv-next/icons`, `@iconify/*`, `@/assets/icons` (vẫn cho `import type`), thẻ `<svg>` trong template | `BaseIcon` |
| 5 | Mọi nơi | `eslint-disable` không ghi lý do | Ghi lý do sau `--` (gói `@eslint-community/eslint-plugin-eslint-comments`) |

Không chặn bằng ESLint, chỉ là quy ước ghi trong skill (chốt 30/12/2026, vì luật dễ bắt nhầm):

1. Màn hình và `common/` không import component từ antdv-next, dùng `Base*`.
2. Không bọc `try/catch` quanh `run()`, dùng `success` và `error` trả về. Không `toast.error(error.message)`. Không viết thẳng số mã lỗi, `error.status`, `error.code`.
3. Không dùng `Row`/`Col` để chia bố cục (2.11).

Trong ESLint, nhóm khai báo sau ghi đè nhóm trước, nên mỗi nhóm phải ghi lại đủ cả luật `dayjs`.

### File đi kèm màn hình

Chốt (28/12/2026): hằng số riêng của màn đặt cạnh màn, tên `<tên>.constant.ts`. Không dùng `index.constant.ts`, `index.type.ts` như portal cũ vì tên file trùng nhau, khó tìm.

| Nội dung | Đặt ở đâu |
|---|---|
| Cột bảng, bộ lọc ban đầu, lựa chọn của riêng màn | `views/app/product/product.constant.ts` |
| Kiểu dữ liệu gửi và nhận từ API | `types/product.ts` |
| Hằng số nhiều màn cùng dùng | `constants/` |
| Kiểu chỉ màn đó dùng | Viết trong file `.vue`, nhiều thì tách `product.type.ts` |

- Màn thứ hai cần tới thì chuyển ra `constants/`, không import chéo giữa hai màn.
- Màn dưới khoảng 5 cột, không có gì khác thì để thẳng trong `.vue`.
- ESLint: luật bắt hằng số viết `UPPER_CASE` phải thêm `src/**/*.constant.ts`, nếu không sẽ báo lỗi (đã thử).

### Component: base và common

Chia hai tầng, chỉ import một chiều: view → `common` → `base` → antdv-next.

Ngoại lệ duy nhất (chốt 30/12/2026): `BaseTable` dùng `common/SkeletonTable.vue`. ESLint chỉ mở đúng file này bằng `'!@/components/common/SkeletonTable.vue'` (đã thử, các file khác trong `common/` vẫn bị chặn). `SkeletonTable` chỉ import `BaseSkeleton`, không import `BaseTable`, để không thành vòng lặp.

| | `components/base/` | `components/common/` |
|---|---|---|
| Là gì | Khung, nguyên liệu | Ghép từ `Base*` cho một việc hay lặp lại |
| Tên | Luôn có tiền tố `Base` | Tên theo loại + việc: `ModalDelete`, `ModalReason`, `SkeletonTable`, `SkeletonForm` |
| Import antdv-next | Được | Không, chỉ dùng `Base*` |
| Màn hình dùng | Được | Được |
| Ví dụ | `BaseModal`, `BaseTable` | `ModalConfirm`, `ModalDelete` |

- Popup không gọi API. Màn hình truyền hàm qua `action`, popup lo hiện loading và tự đóng khi xong. `action` trả về `false` thì popup giữ mở.
- Component chỉ một tính năng dùng thì để ở `views/app/<tính năng>/components/`. Tính năng thứ hai cần thì chuyển ra `components/common/`, không import chéo giữa hai tính năng.
- Lý do: portal cũ có 6 file popup xóa, trong đó 3 file của tài khoản gần như giống hệt, chỉ khác đường dẫn API.

### Bọc gần như toàn bộ component (chốt 29/12/2026)

- Màn hình và `common/` không import component từ antdv-next, chỉ dùng `Base*`. Không chặn bằng ESLint, là quy ước trong skill (chốt 30/12/2026, xem bảng luật import ở mục 6).
- Hai kiểu bọc:
  - **Có xử lý thêm:** nút, icon, nhóm nhập liệu, bảng, bộ lọc, biểu đồ, popup.
  - **Bọc mỏng:** các loại còn lại, chỉ chuyển props, sự kiện, slot xuống antdv-next, khoảng 20 dòng một file. Sau này cần đổi thì sửa một chỗ.
- Đã thử sinh 32 file bọc mỏng: gõ sai prop đều bị type-check bắt (32/32). Dùng thử 7 loại, `v-model`, `items`, slot chạy đúng.
- `BaseSwitch` phải tự khai báo `v-model:checked` kiểu `boolean`, vì antdv-next khai báo kiểu rộng hơn nên type-check báo lỗi.
- Không bọc: `ConfigProvider`, `App`, `StyleProvider` (chỉ dùng ở `App.vue`), `notification` (thông báo dùng `useToast`), nhóm chia bố cục như `Flex`, `Space`, `Row`, `Col`, `Typography` (dùng Tailwind).
- Danh sách trên là đủ dùng cho portal. Làm trước những cái màn mẫu Product cần, còn lại làm khi có màn dùng tới.

### Truyền props xuống component antdv-next bằng `$attrs`

Chốt (28/12/2026): `Base*` chỉ khai báo props do mình thêm. Mọi thứ khác nơi dùng truyền vào (props, sự kiện, class) đi thẳng xuống component antdv-next.

```vue
<script setup lang="ts">
defineOptions({ inheritAttrs: false });
defineProps<{ name: string; label?: string }>(); // chỉ phần của mình
</script>

<template>
  <AFormItem :label="label">
    <AInput v-bind="$attrs" v-model:value="value">
      <template v-for="(_, slotName) in $slots" :key="slotName" #[slotName]="slotProps">
        <slot :name="slotName" v-bind="slotProps ?? {}" />
      </template>
    </AInput>
  </AFormItem>
</template>
```

- `inheritAttrs: false` bắt buộc khi component antdv-next nằm bên trong thẻ khác, nếu không thuộc tính rơi vào thẻ ngoài cùng. Component antdv-next là thẻ ngoài cùng (`BaseButton`) thì Vue tự truyền, không cần viết.
- `v-bind="$attrs"` đặt trước những gì `Base*` phải giữ quyền quyết định (`v-model`, `disabled` khi đang tải), để nơi dùng không ghi đè.
- `$attrs` không gồm slot, nên chuyển slot riêng như trên.
- Không khai báo lại props antdv-next đã có, trừ khi `Base*` đổi mặc định hoặc đổi cách xử lý.
- Cần `fallthroughAttributes` ở mục 8 để vẫn được gợi ý và báo lỗi khi gõ sai. Đã thử: props, class, slot xuống đúng `AInput`; gõ sai tên hoặc giá trị đều bị báo lỗi.

### Màn CRUD: giống nhau ở cả giao diện và code

**Trạng thái:** chốt. Tên hàm service chốt 29/12/2026, cách gọi API và xử lý kết quả (5.2, 5.4 tới 5.10) chốt 30/12/2026. Bỏ `useTable`, `useProductTable`, `useSubmit`.

Luồng hiện tại của vue-3-base:

![Luồng lấy danh sách sản phẩm trong vue-3-base](luong-goi-api.png)

Sửa hình thì sửa `luong-goi-api.html` rồi chụp lại.

Đề xuất: giữ nguyên các lớp và `useProduct`, sửa trong `useAsync` và `useApi`.

```mermaid
flowchart LR
    subgraph view["views/app/product"]
        L["ProductListView.vue<br/>giữ page, bộ lọc<br/>gọi list.run, remove.run"]
        F["ProductCreateView.vue, ProductEditView.vue<br/>gọi create.run, update.run"]
    end
    subgraph comp["composables"]
        P["useProduct.ts<br/>list, detail, create, update, remove"]
        A["useAsync.ts<br/>loading, error, data<br/>run trả success, data"]
        X["useApi.ts<br/>token, bỏ lớp vỏ, toast lỗi"]
    end
    S["services/productService.ts<br/>getProductList, deleteProduct..."]
    B[("Backend")]
    T["BaseTable"]

    L --> P
    F --> P
    P --> A
    A --> S --> X --> B
    A -. "data, loading" .-> L
    L --> T
```

| Phần | File | Mỗi tính năng tự viết |
|---|---|---|
| Đường dẫn API | `services/productService.ts`: `getProductList`, `getProductDetail`, `createProduct`, `updateProduct`, `deleteProduct` | Có |
| Trạng thái gọi API | `composables/useProduct.ts`: `list`, `detail`, `create`, `update`, `remove` | Có, mỗi việc một dòng |
| loading, error, data | `composables/useAsync.ts` | Không |
| Trang, bộ lọc | Trong màn danh sách | Có, khoảng 15 dòng |
| Giao diện | `BaseFilter`, `BaseTable`, `BaseModal`, `ModalDelete` | Cột, ô lọc, trường của form |

```ts
export const useProduct = () => ({
  list: useAsync(productService.getProductList),
  detail: useAsync(productService.getProductDetail),
  create: useAsync(productService.createProduct),
  update: useAsync(productService.updateProduct),
  remove: useAsync(productService.deleteProduct),
});
```

Xử lý kết quả API chia ba tầng (chốt 30/12/2026):

![Kết quả gọi API: ai lo việc gì](ket-qua-api.png)

Sửa hình thì sửa `ket-qua-api.html` rồi chụp lại.

| Số | Tầng | Lo việc gì |
|---|---|---|
| 5.4a | `useApi`, viết một lần | Gộp request trùng, mọi lỗi HTTP (5.9), mất mạng, quá thời gian, HTTP 200 nhưng `code` khác 0, câu báo thành công |
| 5.4b | service, một lần cho mỗi API | `showSuccess: true` cho thêm, sửa, xóa. Nhận thêm `config` khi có màn cần tự xử lý một mã lỗi |
| 5.4c | màn hình | Chỉ viết thành công thì làm gì tiếp: về danh sách, hoặc tải lại. Không tự báo thành công, không tự báo lỗi API. Mã nào (`code` hoặc HTTP status) tự xử lý thì khai báo `skipError: [mã]` ngay chỗ gọi |
| 5.4d | ESLint và quy ước | ESLint chặn import thẳng `services/`, `useApi`, `axios` trong `views/`, `components/`. Phần còn lại là quy ước trong skill: không `try/catch` quanh `run()`, không `toast.error(error.message)`, không viết số trong `is()`, `skipError`, không dùng `error.status`, `error.code` (xem bảng luật import ở mục 6) |

```ts
const handleCreate = async (payload: ProductPayload) => {
  const { success } = await create.run(payload);
  if (success) await backToList();
};
```

Lý do, đếm bằng script trong `views` của omni-chanel (gần đúng): interceptor đã báo lỗi chung nhưng màn hình vẫn có 223 khối `catch`, trong đó 144 chỉ làm việc chung (báo lỗi, tắt loading, bỏ qua request bị hủy). 83/99 thông báo thành công chỉ hiện lại câu backend trả. Phải thêm `suppressNextErrorOccurredToastOnce` để chặn báo lỗi hai lần khi gặp 403.

Bên trong `useAsync` và `useApi`:

- 5.2a: `run()` trả `{ success, data, error }`. Request bị hủy thì `success: false`, `error: null`.
- 5.2b: `loading`, `error`, `data` chỉ theo lần gọi mới nhất. Mỗi lần gọi vẫn nhận kết quả của chính nó. Lần mới nhất bị lỗi thì `data` về `null`, không để dữ liệu của bản ghi trước.
- 5.2d: request giống hệt đang chạy thì không gửi thêm, các nơi gọi cùng nhận kết quả của cái đang chạy (đổi so với đề xuất trước). Cách cũ là hủy một trong hai nên nơi bị hủy trống dữ liệu mà không báo lỗi. Vừa ghi xong thì lần đọc sau luôn gửi mới.
- 5.2e: chuyển trang thì chỉ hủy request đọc. Request ghi vẫn chạy và báo kết quả, nhưng màn đã đóng thì không chạy bước tiếp, nên không tự kéo người dùng về danh sách.
- 5.2f: lỗi code phía giao diện xảy ra trong service thì in ra console và hiện "Đã có lỗi xảy ra", không để im lặng.
- Mọi lỗi đổi thành `ApiError` (có `code`, `message`), kể cả khi backend trả HTTP 4xx. Màn hình chỉ so một kiểu. Có thêm `status` là HTTP status. `is()` và `skipError` so với cả `code` lẫn `status`, nên `is(HTTP_STATUS.NOT_FOUND)` đúng kể cả khi body kèm `code` khác. Một số vừa là HTTP status vừa là `code` với nghĩa khác nhau thì xét thẳng `error.status`.
- Câu báo của API, cả thành công lẫn lỗi, giữ lại khi chuyển trang, vì đổi route thì toast bị đóng. Đánh dấu theo từng thông báo, không dùng cờ chung `keepNextRoute` như vue-3-base: cờ đó còn sót lại khi không có chuyển trang, làm thông báo cũ không được đóng.
- Gửi file (`FormData`) không kiểm tra trùng: nội dung file không so được nên 3 file gửi cùng lúc bị coi là một, mất 2 file (đã thử).
- Tải file mà backend báo lỗi: JSON lỗi nằm trong Blob, phải đọc ra trước khi kiểm tra `code`. Không làm thì lưu ra file hỏng (đã thử).
- Bảng, trang chi tiết, trang sửa tải lỗi thì hiện `BaseError`: "Không tải được dữ liệu" và nút Thử lại. Không có thì trang sửa bị trắng.
- Đã thử 9 tình huống với API giả: thêm thành công có và không có câu của backend, lỗi nghiệp vụ, trùng tên (HTTP 200 và 409), 500, 403 khi xóa, xóa thành công, tải danh sách không báo gì. ESLint bắt đúng cả hai trường hợp cấm.
- Không để `run()` trả `true`/`false`: màn cần dữ liệu trả về (đăng nhập, thêm xong mở chi tiết) sẽ không lấy được. Không giữ cách trả thẳng dữ liệu: backend trả `data: null` khi xóa thành công thì giống hệt lúc lỗi.
- Quên kiểm tra `success` mà dùng `data` thì type-check báo lỗi (đã thử).
- 401: luôn hiện câu của backend, backend không gửi câu thì hiện "Phiên đăng nhập đã hết hạn". Request có gửi token thì về trang đăng nhập, chỉ báo một lần. Không có token (đang đăng nhập) thì ở lại trang.
- Màn hình lấy ra dùng thì đổi tên: `const { data: productPage, loading: isLoading, error: listError } = list`, template không phải viết `.value`.

Kết quả thử cùng một kịch bản, `useAsync` và `useApi` của vue-3-base so với bản sửa:

| Tình huống | Hiện tại | Bản sửa |
|---|---|---|
| Xóa thành công, backend trả `data: null` | `null`, giống hệt lúc lỗi | `success: true` |
| Tìm hai lần, kết quả cũ về sau | Hiện kết quả cũ | Hiện kết quả mới |
| Lỗi 502, backend không kèm câu báo | Không báo gì | "Đã có lỗi xảy ra" |
| Sai mật khẩu (401) | Không báo gì | Câu của backend |
| Hết phiên, hai request cùng 401 | Về trang đăng nhập, không báo gì | Báo hết phiên một lần |
| Gửi "Lưu" hai lần sát nhau | Backend tạo 2 bản ghi | 1 bản ghi |

Các loại hành động (lấy từ omni-chanel, đã thử với API giả):

| Số | Hành động | Khai báo (`showSuccess` ở service, `skipError` ở màn hình) | Màn hình viết |
|---|---|---|---|
| 5.5a | Xóa có nhiều tình huống | `showSuccess`, `skipError: [IN_USE]` | Đang được dùng thì mở popup khác, đã bị xóa thì tải lại, lỗi khác không viết gì |
| 5.5b | Duyệt, từ chối, khóa qua popup | `showSuccess` | Hàm trả `success` thì lỗi popup giữ mở, chữ đã gõ còn nguyên |
| 5.5c | Lỗi gắn vào ô nhập, một hoặc nhiều ô | `skipError: [mã]` | `setFieldError`, lấy danh sách ô ở `error.data` |
| 5.5d | Backend hỏi lại rồi mới cho lưu | `showSuccess`, `skipError: [mã]` | Mở popup hỏi, đồng ý thì gọi lại kèm cờ xác nhận |
| 5.5e | Nhiều bước, ví dụ tải file rồi lưu | `showSuccess` chỉ ở bước cuối | Bước nào lỗi thì dừng, lấy `data` của bước trước dùng cho bước sau |
| 5.5f | Làm hàng loạt, thành công một phần | Không bật `showSuccess` | Đọc `data`, có dòng lỗi thì mở popup kết quả |
| 5.5g | Xuất file | `responseType: 'blob'` | `if (success) downloadFile(data)`. Tên file lấy từ header `content-disposition`, không có thì dùng tên mặc định khai báo ở service |
| 5.5h | Gọi ngầm, gọi lặp theo thời gian | `skipError: true` | Không viết gì |
| 5.5i | Kiểm tra với backend ngay khi đang gõ, ví dụ mã giới thiệu | `skipError: true` | Lỗi nào cũng `setFieldError` bằng `error.message` |
| 5.5k | Báo cáo nhiều ô, mỗi ô một API | Không khai báo gì | Mỗi ô một `useAsync` riêng, có `loading` riêng |
| 5.5l | Câu báo thành công do màn hình đặt, ví dụ "Đã thu hồi ứng dụng Kho" | `showSuccess: 'câu báo'` | Truyền qua `config` khi gọi |

```ts
const handleDelete = async () => {
  const { success, error } = await remove.run(selected.value.id, {
    skipError: [PRODUCT_ERROR_CODE.IN_USE],
  });
  if (error?.is(PRODUCT_ERROR_CODE.IN_USE)) isInUseOpen.value = true;
  if (success || error?.is(PRODUCT_ERROR_CODE.NOT_EXIST)) await fetchProductList();
};
```

Lỗi có mã, nằm ở `code` trong body hoặc ở HTTP status, màn hình viết như nhau (đã thử):

| Số | Mã lỗi | Ai xử lý | Kết quả |
|---|---|---|---|
| 5.6a | Không cần làm gì riêng | `useApi` | Tự hiện câu của backend |
| 5.6b | Cần làm thêm, vẫn hiện câu báo | Màn hình: `if (error?.is(MÃ))` | Hiện câu báo và chạy thêm việc riêng, ví dụ tải lại danh sách |
| 5.6c | Thay câu báo bằng cách khác | Màn hình: `skipError: [MÃ]` và `if (error?.is(MÃ))` | Không hiện câu báo, mở popup hoặc gắn lỗi vào ô. Dữ liệu kèm theo ở `error.data` |
| 5.6d | Màn nào cũng xử lý giống nhau | `useApi` | Thêm một nhánh trong `useApi`. Backend omni-chanel chưa có mã nào loại này, hết phiên và không có quyền đều dùng HTTP status |

- `skipError` khai báo ở màn hình, không ở service (đổi so với đề xuất trước). Khai báo ở service thì màn khác dùng chung API mà không xử lý mã đó sẽ không báo gì.
- Mã lỗi khai báo trong `skipError` thì màn hình phải tự xử lý. Mã không khai báo thì `useApi` báo, nên không có lỗi nào bị im lặng. Ở omni-chanel, `SmsForm.vue` tắt báo lỗi cho mọi mã nhưng chỉ xử lý một mã, các lỗi khác không báo gì.
- Xử lý thất bại thì kiểm tra `error`, không dùng `!success`: request bị hủy cũng là `success: false` nhưng `error` là `null`.
- Mã lỗi theo tính năng đặt ở `constants/apiErrorCode.ts`, HTTP code dùng `HTTP_STATUS` ở `constants/httpStatus.ts` (thêm `PAYLOAD_TOO_LARGE: 413`). Không viết số trực tiếp ở nơi khác.
- Một chỗ không muốn hiện báo thành công thì cho hàm service nhận thêm `config`, chỉ thêm khi cần.
- Gọi nhiều id cùng lúc: mỗi lần gọi nhận đúng kết quả của nó, nhưng `loading` chỉ theo lần gọi cuối. Cần `loading` chung thì gom vào một hàm service.

Đối chiếu với omni-chanel (29/12/2026, quét bằng script 449 file, đọc các chỗ có xử lý riêng): 347 lời gọi API, 343 khối `catch`, 194 nhánh `else` của `code === 0`, trong đó 16 nhánh có việc riêng. Bản đề xuất trước còn thiếu các ca sau, đã vá và thử lại trong bản thử:

| Số | Ca trong omni-chanel | Trước khi vá | Sau khi vá |
|---|---|---|---|
| 5.7a | Báo cáo, danh sách dùng POST để đọc, bấm Tìm hai lần cùng bộ lọc | Màn hình không hiện dữ liệu | Hiện đúng, nút vẫn quay tới khi xong |
| 5.7b | Xuất file, gửi file lâu hơn 15 giây (omni-chanel không giới hạn thời gian) | Bị ngắt ở giây 15 | Chờ tối đa 120 giây |
| 5.7c | Màn hình tự truyền `signal` để hủy | Không hủy được | Hủy được |
| 5.7d | HTTP 404 kèm `code` khác, ví dụ doanh nghiệp không tồn tại thì về danh sách | Không nhận ra 404 | `error.is(HTTP_STATUS.NOT_FOUND)` |
| 5.7e | Câu báo thành công do màn hình đặt (14 chỗ) | Không có cách khai báo | `showSuccess: 'câu báo'` |
| 5.7f | `try/catch` không liên quan API: đọc JSON, xử lý ảnh | ESLint chặn nhầm | Chỉ chặn khi bọc `run()` |
| 5.7g | Màn hình tự kiểm tra rồi báo, ví dụ "Template đã được sử dụng, không được phép xoá" | ESLint chặn nhầm | Chỉ chặn báo lại lỗi API |

Nếu backend giữ nguyên kiểu đang có của omni-chanel (đã thử với API giả, chỉ sửa trong `useApi`, màn hình không đổi):

| Số | Backend cũ trả | Base mới xử lý |
|---|---|---|
| 5.8a | HTTP 200, `{ code, message, data }`, `code` là 0 hoặc khác 0 | Theo 5.6 |
| 5.8b | `code: 200` là thành công (nhóm API ứng dụng tích hợp) | `useApi` nhận cả 0 và 200 |
| 5.8c | HTTP 401 | Báo một lần, về trang đăng nhập |
| 5.8d | HTTP 403 | Báo không có quyền, đứng yên, gọi lại `me()` để lấy quyền mới |
| 5.8e | HTTP 422 | Bỏ popup "gói dịch vụ hết hiệu lực" của omni-chanel (chốt 30/12/2026): đó là quy ước riêng của backend omni-chanel, ngược với chuẩn HTTP. 422 xử lý như lỗi 4xx khác: toast câu của backend |
| 5.8f | HTTP 4xx khác, 5xx | Theo 5.9 |
| 5.8g | `{ status, msg, data }` | Chưa xử lý, lỗi kiểu này bị coi là thành công. omni-chanel chỉ còn kiểu này ở code không màn nào dùng, nên khi thật sự gặp mới thêm |

- Với backend cũ thì hết phiên và không có quyền chỉ nhận theo HTTP 401, 403. Không nhận `code` 1001, 1004 của vue-3-base, vì nếu backend cũ dùng 1001 cho lỗi nghiệp vụ thì người dùng bị đăng xuất nhầm.

Câu báo theo từng loại lỗi HTTP (đã thử với body có `code`, body rỗng, HTML và JSON lỗi mặc định của Spring):

| Số | Loại lỗi | Body đúng kiểu, có câu báo | Không có câu báo |
|---|---|---|---|
| 5.9a | 400, 405, 408, 409, 500 | Câu của backend | "Đã có lỗi xảy ra" |
| 5.9b | 403 | Câu của backend | "Bạn không có quyền thực hiện thao tác này" |
| 5.9c | 404 | Câu của backend | "Không tìm thấy dữ liệu" |
| 5.9d | 413 | Câu của backend | "File quá lớn" |
| 5.9e | 429 | Câu của backend | "Bạn thao tác quá nhanh, vui lòng thử lại sau" |
| 5.9f | 502, 503, 504 | Câu của backend | "Máy chủ đang bận, vui lòng thử lại sau" |
| 5.9g | Mất mạng | Không có | "Không kết nối được máy chủ, vui lòng kiểm tra mạng" |
| 5.9h | Quá thời gian: 30 giây, gửi hoặc xuất file 120 giây | Không có | "Máy chủ phản hồi quá lâu. Vui lòng kiểm tra lại dữ liệu trước khi thử lại" |
| 5.9i | HTTP 200 nhưng trả trang HTML hoặc JSON cụt | Không có | "Đã có lỗi xảy ra" |

- Hiện câu của backend khi body có `code` khác 0, hoặc lỗi 4xx chỉ có `message`. Không hiện khi body có trường `error` (máy chủ tự sinh) hoặc lỗi 5xx không kèm `code`, vì đó là câu kỹ thuật, ví dụ `Cannot invoke "String.length()"...`.
- Các câu trên khai báo một chỗ ở `constants/text.ts` (`HTTP_ERROR_TEXT`).
- Nhiều API cùng lỗi: câu giống nhau hiện một lần, câu khác nhau hiện tối đa 3 thông báo.
- 401 trả về muộn của phiên cũ không đăng xuất phiên mới.
- Hành động của popup bị lỗi code thì nút ngừng quay, vẫn đóng được popup.

Cấu trúc dữ liệu của backend omni-chanel (đọc từ `docs/api/api-spec/cr06-cr07.json`, `LoginView.vue`, `userSession.ts`). Chạy thử 29 tình huống qua giao diện với backend giả đúng cấu trúc này: đều đúng sau khi đổi các chỗ dưới đây. Trước khi đổi, 5.10a và 5.10c hỏng mà không báo lỗi gì.

| Số | Backend trả | Bản thử cũ | Đổi ở đâu |
|---|---|---|---|
| 5.10a | Danh sách: `data: { items, paging: { current, size, total_pages, total_records } }` | Chỉ hiện 1 trang | Service đổi sang `{ items, total }` |
| 5.10b | Tham số trang có 3 kiểu: `page_index, page_size`; `pageIndex, pageSize`; `page, size` (truyền thẳng số trang, không trừ 1, trả `content, totalElements`) | Gửi `page, pageSize` nên luôn ra trang 1 | Màn hình luôn dùng `page, pageSize`, service đổi tên theo từng API |
| 5.10c | Đăng nhập trả `jwt_token`, thông tin người dùng nằm trong JWT | Đăng nhập đúng vẫn đứng ở trang đăng nhập | `authService.login` và `utils/token.ts` (giải mã UTF-8 cho tên tiếng Việt) |
| 5.10d | Quyền lấy bằng API riêng, chỉ trả `{ permissions }` | Mất tên người dùng sau khi lấy quyền | `userStore.setUserData` chỉ ghi đè phần có trong dữ liệu mới |
| 5.10e | Vài API trả thẳng dữ liệu, không có vỏ `{ code, message, data }` | Chạy đúng | Không phải đổi |
| 5.10f | HTTP 400 chỉ có `message`, không có `code` | Mất câu của backend | `useApi`, đã sửa theo 5.9 |

```ts
getProductList: async ({ page, pageSize, ...filter }: PageParams & ProductFilter): Promise<PageResult<Product>> => {
  const { data } = await useApi().get<PagingResponse<Product>>(API_URL.PRODUCTS, {
    params: { page_index: page, page_size: pageSize, ...filter },
  });
  return { items: data.items, total: data.paging.total_records };
},
```

- Màn danh sách, màn sửa, `useProduct`, `useAsync` không phải đổi dòng nào khi đổi cấu trúc backend.
- Bỏ các mã mẫu 1000 tới 1005 và 5000 trong `API_ERROR_CODE`: `API_ERROR_CODE.FORBIDDEN` là 1004, dễ dùng nhầm thay cho `HTTP_STATUS.FORBIDDEN`.
- Cổng mạng trả 502 mà không có header CORS thì trình duyệt không cho đọc mã lỗi, nên hiện câu mất mạng thay vì câu máy chủ bận. Không sửa được ở phía giao diện.
- Chưa làm trong base: bước OTP khi đăng nhập (`otp_active`), đổi mật khẩu lần đầu (`is_first_login`).

API lỗi ở form thì hiển thị thế nào (chốt 30/12/2026, đã thử trong bản thử):

![Ba trường hợp API lỗi ở form](form-loi.png)

| Số | API lỗi | Cách hiển thị |
|---|---|---|
| 5.11a | Tải bản ghi đang sửa | Thay cả form bằng `BaseError`. Không hiện form trống, tránh lưu đè dữ liệu rỗng |
| 5.11b | Tải danh sách của một ô chọn | Giữ form. Dưới ô hiện "Không tải được danh sách", mở ô ra có nút Thử lại. `BaseSelect` nhận `:loading`, `:error`, `@retry` |
| 5.11c | Như trên, ô đã có giá trị cũ | Hiện "Không tải được tên" thay cho số id. Giá trị cũ vẫn giữ, lưu vẫn gửi đúng id |
| 5.11d | Bấm Lưu, lỗi thuộc về một ô | Màn hình khai báo `skipError: [mã]` rồi `setFieldError`, câu báo nằm dưới ô, không có toast (theo 5.5c) |
| 5.11e | Bấm Lưu, lỗi không thuộc ô nào (500, mất mạng) | Chỉ toast, chữ đã nhập còn nguyên |

- Không thêm khung lỗi trên nút Lưu (người dùng quyết 30/12/2026): lỗi của ô nào thì gắn vào ô đó như omni-chanel (`FormDetail.vue` của SMS brandname, `FormTaiKhoanDaiLy.vue`).
- Không khóa nút Lưu vì API lỗi. Chỉ khóa trong lúc đang gửi, để không gửi hai lần.
- Nguồn đã đọc (30/12/2026): Cloudscape ([errors](https://cloudscape.design/patterns/general/errors/), [error messages](https://cloudscape.design/patterns/general/errors/error-messages/), [disabled](https://cloudscape.design/patterns/general/disabled-and-read-only-states/)), Primer ([degraded experiences](https://primer.style/ui-patterns/degraded-experiences), [forms](https://primer.style/product/ui-patterns/forms/)), Carbon ([forms](https://carbondesignsystem.com/patterns/forms-pattern/), [notification](https://carbondesignsystem.com/patterns/notification-pattern/)), [GOV.UK button](https://design-system.service.gov.uk/components/button/), [NN/g](https://www.nngroup.com/articles/error-message-guidelines/), [Agriculture](https://design-system.agriculture.gov.au/patterns/loading-error-empty-states).
- Các nguồn không thống nhất ở 5.11b: Primer trang forms khuyên khóa ô bị thiếu dữ liệu, Primer trang degraded experiences lại khuyên không khóa. Chọn không khóa vì cần bấm được nút Thử lại trong ô.
- Các mã 1000 tới 1005 trong `constants/apiErrorCode.ts` là mã mẫu của vue-3-base, phải thay bằng mã thật (omni-chanel để ở `shared/code.shared.ts`).

Loading và khung xám (chốt 30/12/2026, đã thử trong bản thử). Câu nhớ: chưa có dữ liệu thì khung xám, đã có dữ liệu thì phủ mờ, người dùng bấm nút thì xoay trong nút.

![Bảng và form lúc đang tải](loading-bang-form.png)

![Dashboard lúc mở trang, đổi tháng, một khối bị lỗi](loading-dashboard.png)

| Số | Khối | Tải lần đầu | Tải lại (đổi lọc, phân trang, đổi tháng) | Lỗi |
|---|---|---|---|---|
| 5.12a | Bảng | `SkeletonTable` | Phủ mờ vùng bảng, giữ dòng cũ | Báo lỗi và nút Thử lại trong vùng bảng |
| 5.12b | Card, chart | Khung xám cao bằng nội dung | Phủ mờ riêng khối đó, giữ số cũ | Báo lỗi và nút Thử lại trong khối đó |
| 5.12c | Form sửa | `SkeletonForm` | Không có | `BaseError` thay cả form (5.11a) |
| 5.12d | Ô chọn | Vòng xoay nhỏ trong ô | Như lần đầu | Chữ đỏ dưới ô, không khóa ô (5.11b) |
| 5.12e | Nút Lưu, Xóa, Xuất file | Không có khung xám | Vòng xoay trong nút, khóa ngay | Lỗi ở ô hoặc toast (5.11d, 5.11e) |
| 5.12f | Mở app, F5 | `BaseSpin fullscreen` trong lúc chờ `me()` | Không có | Dùng tạm quyền đang lưu (mục 4) |

Quy tắc:

| Số | Quy tắc |
|---|---|
| 5.12g | Mỗi API một khối, tự tải và tự báo lỗi. API nào xong trước hiện trước, một khối lỗi không ảnh hưởng khối khác |
| 5.12h | Tiêu đề trang, bộ lọc, nút luôn hiện ngay, không làm khung xám |
| 5.12i | Khung xám cao bằng nội dung thật để trang không bị giật. Bảng thì số cột xám bằng số cột đang hiện, số dòng theo `pageSize`, tối đa 20 |
| 5.12k | Nhiều ô số dùng chung một API thì gộp thành một khối, chỉ một vòng xoay và một chỗ báo lỗi |
| 5.12l | Chờ 250ms mới hiện khung xám và lớp phủ, API nhanh thì không bị nháy. Không áp dụng cho nút: nút phải khóa ngay |
| 5.12m | Không phủ toàn trang cho việc thường ngày, chỉ dùng lúc mở app. omni-chanel gọi lớp phủ toàn trang 254 lần trong 129 file |
| 5.12n | Lớp phủ chỉ chặn chuột, không chặn bàn phím (đã thử). Chống gửi hai lần thì dùng `:loading` của nút |

Component:

| Component | Việc | Màn hình phải viết |
|---|---|---|
| `base/BaseLoadingIcon` | Hình vòng xoay, kiểu vòng tròn. Muốn đổi kiểu thì chỉ sửa file này | Không |
| `base/BaseSpin` | Phủ mờ một vùng, thêm `fullscreen` thì phủ toàn trang. Có sẵn `delay` 250 | `:spinning` |
| `base/BaseSkeleton` | Một thanh, một ô hoặc một khối xám. Phần chờ 250ms viết bằng CSS | Hiếm khi dùng trực tiếp |
| `common/SkeletonTable` | Các dòng xám của bảng, nhận số dòng và số cột. Chỉ dùng bên trong `BaseTable` | Không |
| `base/BaseTable` | Tự chọn khung xám, lớp phủ, lỗi, "Trống" | `:rows`, `:loading`, `:error`, `@retry` |
| `base/BaseCard` | Như `BaseTable` nhưng cho card và chart | `:data`, `:loading`, `:error`, `:height`, `@retry` |
| `common/SkeletonForm` | Các ô xám của form, nhận số ô. Chỉ dùng bên trong `PageForm` | Không |
| `common/PageForm` | Tự chọn khung xám, lỗi hoặc ô nhập | `:loading`, `:error`, `:fields`, `@retry` |

```vue
<!-- Danh sách -->
<BaseTable :columns="columns" :rows="productPage?.items" :loading="isLoading" :error="listError" @retry="fetchProductList" />

<!-- Sửa -->
<ProductForm v-if="product" title="Sửa sản phẩm" :product="product" :saving="isSaving" @submit="handleUpdate" />
<PageForm v-else title="Sửa sản phẩm" :loading="isLoading" :error="detailError" :fields="2" @retry="fetchProduct" />

<!-- Dashboard -->
<BaseCard title="Sản lượng theo ngày" :height="220" :data="lineData" :loading="isLineLoading" :error="lineError" @retry="line.run()">
  <template #default="{ data }"><BaseChart type="area" :height="220" :series="data" /></template>
</BaseCard>
```

Vòng xoay khai báo một lần ở `App.vue`, nút, bảng và `BaseSpin` tự đổi theo. Phải truyền hàm để mỗi chỗ có vòng xoay riêng:

```ts
const renderLoading = () => h(BaseLoadingIcon);
// <AConfigProvider :spin="{ indicator: renderLoading }" :button="{ loadingIcon: renderLoading }">
```

`BaseSkeleton` chờ 250ms bằng CSS, không cần hẹn giờ trong code:

```css
.base-skeleton { animation: skeleton-in 0.2s ease 250ms both; }
@keyframes skeleton-in { from { opacity: 0; } }
```

`BaseTable` vẽ khung xám theo cột bằng cách thay thân bảng, truyền vào `:components="{ body: { wrapper: TableBody } }"`:

```ts
const isFirstLoad = computed(() => props.loading && !props.rows);

const TableBody: FunctionalComponent = (_, { slots }) => {
  const content = slots.default?.() ?? [];
  if (!isFirstLoad.value) return h('tbody', content);
  // Chưa có dòng nào thì antdv-next vẽ một ô trải hết số cột đang hiện, tính cả cột ô chọn
  const [measureRow, emptyRow] = content;
  const columns = Number(emptyRow?.props?.colSpan) || props.columns.length;
  const pageSize = (attrs.pagination && attrs.pagination.pageSize) || 10;
  return h('tbody', [measureRow, h(SkeletonTable, { columns, rows: Math.min(pageSize, 20) })]);
};
```

Khi viết thật cần chú ý:

- "Chưa tải lần nào" là `data === null` có sẵn trong `useAsync`, không khai báo thêm biến. Truyền thẳng `productPage?.items`, không viết `?? []`, nếu không bảng sẽ hiện "Trống" lúc đang tải.
- `BaseCard`: `data` là `null` thì coi là chưa tải, không truyền `data` thì là khối tĩnh.
- Lớp phủ của bảng cũng phải chờ 250ms: `:loading="{ spinning, delay: 250 }"`.
- Không tạo dòng giả cho bảng: hàm sắp xếp của cột đọc vào dòng giả sẽ bị lỗi khi bấm Thử lại (đã gặp).
- `colSpan` là thông tin nội bộ của antdv-next 1.9.0. Nâng phiên bản thì thử lại. Nếu họ đổi, khung xám tự đếm theo `columns`, chỉ có thể lệch số ô.
- Ô chọn: antdv-next 1.9.0 có khai báo `loadingIcon` cho `Select` nhưng không chạy. `BaseSelect` tự hiện `BaseLoadingIcon` qua slot `suffix` khi đang tải.
- Không gộp khung xám vào `ProductForm` được: `useForm` chỉ nhận `initialValues` lúc tạo, dữ liệu về sau thì ô vẫn trống (đã thử). Phải có dữ liệu rồi mới tạo `ProductForm`.
- Màn sửa phải tải lại khi `id` trên URL đổi. Đi thẳng từ sửa sản phẩm 2 sang 3 thì Vue dùng lại màn cũ, bản thử vẫn hiện dữ liệu của sản phẩm 2.
- Dòng có nút cao hơn dòng xám, bảng 10 dòng cao thêm khoảng 100px khi tải xong. Chấp nhận vì bên dưới chỉ có phân trang.

Đã thử: 10 loại bảng (ô chọn dòng, mở rộng dòng, cột ẩn, cột cố định, gộp tiêu đề, cuộn, hàng tổng...), dashboard 4 ô số và 2 chart, 29 tình huống backend. Chưa thử: gộp nhiều ô số vào một khối (5.12k), màn chờ `me()` (5.12f).

Không dùng: hàm `useSmoothLoading` (gọi `start()` hai lần thì khung xám hiện mãi), giữ khung xám tối thiểu 400ms và chuyển cảnh mờ dần (API 270ms thì form hiện sau 1064ms, cách trên là 276ms).

Nguồn đã đọc (30/12/2026): Carbon ([loading](https://carbondesignsystem.com/patterns/loading-pattern/)), Cloudscape ([loading and refreshing](https://cloudscape.design/patterns/general/loading-and-refreshing/)), Vue ([async components](https://vuejs.org/guide/components/async.html), mặc định chờ 200ms), NN/g ([skeleton screens](https://www.nngroup.com/articles/skeleton-screens/), [response times](https://www.nngroup.com/articles/response-times-3-important-limits/)). Mốc 250ms là quy ước của mình. NN/g khuyên một card lẻ trong dashboard dùng vòng xoay, Carbon khuyên dùng khung xám: chọn theo Carbon vì giữ được bố cục và giống bảng.

### 5.14. Bắt lỗi chung của app

**Trạng thái:** đã làm phần bắt lỗi, chờ chốt nơi nhận lỗi

Vấn đề: omni-chanel, vue-3-base đều chưa có chỗ bắt lỗi chung (không có `app.config.errorHandler`, `unhandledrejection`, `window.onerror`). Logic tự viết mà lỗi (trong nút bấm, `watch`, 104 chỗ `setTimeout` của omni-chanel...) thì lỗi chỉ nằm trong console: người dùng thấy bấm không có tác dụng, đội dev không biết.

Lỗi gọi API không thuộc mục này: `run()` không ném lỗi, `useApi` đã báo (mục 5.2).

| Số | Nội dung | Cách làm |
|---|---|---|
| 5.14a | Bắt lỗi ở 3 nơi | `app.config.errorHandler` (lỗi trong component, sự kiện, lifecycle, `watch`, kể cả hàm `async`), `window` sự kiện `error` (lỗi thường ngoài Vue, ví dụ trong `setTimeout`), `unhandledrejection` (Promise lỗi ngoài Vue) |
| 5.14b | Một hàm duy nhất | Cả 3 nơi gọi `reportError(error)` trong `utils/reportError.ts`. Một lỗi chỉ báo một lần |
| 5.14c | Người dùng thấy gì | Toast "Có lỗi xảy ra, vui lòng thử lại. Mã lỗi: ERR-XXXXX" để báo cho hỗ trợ |
| 5.14d | Gửi lỗi về đâu | Chờ chốt. Tạm thời chỉ ghi ra console. Chọn xong chỉ sửa `reportError`, nơi nhận khai báo trong `.env` |
| 5.14e | Gửi những gì | Mã lỗi, câu lỗi, stack, đường dẫn trang, id người dùng, phiên bản app, thời điểm. Không gửi token, mật khẩu, nội dung ô nhập |
| 5.14f | Màn hình | Không viết `try/catch` để ghi log. Chỉ `try/catch` đúng đoạn cần báo riêng, ví dụ `JSON.parse` |

Lựa chọn nơi nhận lỗi (5.14d):

| Số | Nơi nhận | Ưu | Nhược |
|---|---|---|---|
| 1 | API backend, ví dụ `POST /client-logs` | Dữ liệu trong công ty, dùng chung log backend | Backend phải làm API và phần xem lỗi |
| 2 | GlitchTip tự cài | Miễn phí, mã nguồn mở, dùng được thư viện của Sentry, có giao diện gom lỗi | Phải có người cài, duy trì máy chủ |
| 3 | Sentry cloud | Không phải cài | Dữ liệu ở nước ngoài, gói miễn phí có giới hạn |

Cần thêm khi chọn xong: lưu source map ở nơi riêng (không đưa lên web) để đọc được stack của bản build.

Khác omni-chanel: `Base*` không tự gọi API như `VUploadImage`, `LayoutChart` đang làm. Màn hình truyền hàm gọi API vào.

Chỉ cần hỏi backend nếu backend đổi so với omni-chanel (giữ như cũ thì theo 5.8):

1. Mã thành công có luôn là 0 không? omni-chanel có hai chỗ nhận cả 200. Bản thử nhận cả 0 và 200.
2. Có luôn trả câu báo khi thêm, sửa, xóa không?
3. Lỗi nhiều ô và kết quả làm hàng loạt trả về theo dạng nào?
4. Hết phiên và không có quyền trả bằng HTTP 401, 403 hay HTTP 200 kèm `code`? Nếu là `code` thì số nào? Bản thử chỉ nhận HTTP status.
5. (Bỏ 30/12/2026) Base không còn xử lý riêng HTTP 422.
6. Mọi API có trả cùng kiểu `{ code, message, data }` không? omni-chanel còn vài API kiểu `{ status, msg }`, lỗi của kiểu này sẽ bị coi là thành công (đã thử).

Đã chạy thử trên trình duyệt với API giả: đổi trang, xóa dòng cuối thì lùi trang, gõ lọc chưa bấm Tìm, tìm hai lần liên tiếp, xóa lỗi.

Thứ tự trong `<script setup>`: import → props, emits → composable (`useToast`, `use<Tên>`) → cột → state popup → hàm `handle...` → `onMounted`.

`ProductList.vue` của vue-3-base báo lỗi lần nữa sau `useApi`, bỏ khi chép.

Màn mẫu để chép (chốt 28/12/2026): dùng luôn tính năng Product, làm đủ danh sách, lọc, thêm, sửa, xóa, xem chi tiết, phân quyền, validate.

- Là code chạy được, qua type-check và lint như màn thật, nên không bị cũ dần. Không để dạng file mẫu đứng riêng.
- Route chỉ khai báo khi `import.meta.env.DEV`. Đã thử: bản build không có code của màn mẫu.
- Làm màn mới: chép các file `product`, đổi `product` thành tên mới ở mọi thư mục, rồi sửa cột, trường, đường dẫn API.
- Đổi quy ước chung thì sửa màn mẫu trước.

Bộ lọc: đặt ô lọc thẳng trong màn danh sách, bọc bằng `BaseFilter`. Chỉ tách component riêng khi có trên khoảng 6 ô hoặc các ô phụ thuộc nhau. Ô nhập `Base*` phải nhận được `v-model` để dùng trong bộ lọc, ngoài cách nối form qua `name`.

#### Khung trang danh sách, thêm, sửa (chốt 29/12/2026)

Lý do: ở omni-chanel, khối tiêu đề trang bị chép lại trong 55 file `.vue`.

| Phần | Đặt ở đâu | Chứa gì |
|---|---|---|
| Khung trang | `components/common/`: `PageHeader`, `PageList`, `PageForm` | Bố cục, khoảng cách, responsive, nút Hủy và Lưu. Không gọi API, không biết đang là sản phẩm hay khách hàng |
| Nội dung trang | `views/app/product/` | Cột, ô lọc, gọi API, quyền |
| Ô nhập của form | `views/app/product/components/ProductForm.vue` | Ô nhập, luật validate. Phát ra `submit`, không gọi API |

- Khung chỉ có chỗ trống (slot) để màn hình đặt nội dung vào, không nhận cấu hình cột hay ô lọc.
- `ProductCreateView` gọi `create.run`, `ProductEditView` tải `detail` rồi gọi `update.run`. Hai màn dùng chung `ProductForm`.
- Form ít ô, muốn mở bằng popup thì làm khung `ModalForm` trong `common/` thay cho `PageForm`. Chưa làm, khi có màn cần mới thêm.
- Đã chạy thử với API giả: lọc, đặt lại, thêm, sửa, báo lỗi ô trống và sai kiểu, backend báo lỗi thì giữ nguyên dữ liệu đã nhập. Ở 375px không tràn ngang.
- Khi viết `Base*`: giữ nguyên `v-bind="$attrs"`. Viết gộp `v-bind="{ ...$attrs, id }"` thì type-check không nhận ra các prop truyền xuống nữa.

Không làm một component `CrudPage` sinh cả màn từ cấu hình: màn nào hơi khác là phải thêm tùy chọn, về sau khó sửa.

Tên hàm (chốt 29/12/2026): hàm tự viết từ hai từ trở lên. Quy tắc này nằm trong skill riêng của người dùng, không ghi vào `CLAUDE.md`.

### Icon: `BaseIcon`

Chốt có `BaseIcon` (28/12/2026). Bộ icon: Tabler (chốt 28/12/2026), nhiều hình và portal cũ đang dùng. Icon có sẵn bên trong component antdv-next vẫn khác nét, chấp nhận. Cỡ icon: chốt 29/12/2026, theo cỡ chữ của antdv-next (12, 14, 16, 20).

| Cỡ | px | Dùng cho |
|---|---|---|
| `sm` | 12 | Trong tag, ghi chú, chữ nhỏ |
| `md` (mặc định) | 14 | Nút, ô nhập, menu, thao tác trong bảng |
| `lg` | 16 | Nút lớn, menu thu gọn |
| `xl` | 20 | Icon đứng riêng, tiêu đề |

```vue
<BaseIcon name="delete" />
<BaseIcon name="userGroup" size="lg" class="text-primary" />
```

- Tên icon lấy từ `assets/icons/index.ts`, số px chỉ khai báo trong `BaseIcon.vue` (`iconSize`). Gõ sai tên hoặc cỡ là báo lỗi khi build (đã thử).
- Màu theo chữ xung quanh, đổi bằng class Tailwind.
- Icon trang trí được ẩn với trình đọc màn hình. Icon đứng một mình có ý nghĩa thì truyền `label`.

Quy tắc (chốt 28/12/2026): chỉ dùng icon qua `BaseIcon`, và icon phải được khai báo trong `assets/icons/index.ts`.

```ts
export const AppIcons = {
  view: IconEye,
  edit: IconPencil,
  delete: IconTrash,
} as const;
```

- Tên đặt theo ý nghĩa (`delete`), không theo hình (`trash`). Mỗi ý nghĩa chỉ có một icon.
- Cần icon mới thì xem trong file trước, chưa có nghĩa đó mới thêm.
- Component nhận icon qua props (`BaseButton`, menu) thì nhận tên kiểu `AppIcon`, không nhận component icon.
- ESLint chặn: import thẳng `@tabler/icons-vue`, `@antdv-next/icons`, `@iconify/*`; import `AppIcons` ngoài `BaseIcon` (vẫn cho import kiểu `AppIcon`); viết `<svg>` trong template. Đã thử, cả 4 cách gọi sai đều bị báo lỗi.
- ESLint không biết hai tên có cùng nghĩa hay không (ví dụ `delete` và `remove`), phần này xem khi review.

- Nút chỉ có icon vẫn phải có vùng bấm 44px trên điện thoại, không phóng to icon để thay.

### Chép file từ vue-3-base

Phần lớn file giữ nguyên vị trí. Chỉ các file sau khác đi:

| Ở vue-3-base | Ở base-portal |
|---|---|
| `components/ProductList.vue` | `views/app/product/ProductListView.vue` |
| Luật validate trong `LoginView.vue` | Tách ra `schemas/authSchema.ts` |
| Kiểu dữ liệu trong `productService.ts` | Tách ra `types/product.ts` |
| Phần demo Product, nút đăng xuất trong `DashboardView.vue` | Bỏ demo, nút đăng xuất chuyển vào `AppHeader.vue` |
| `components/layouts/LayoutDefault.vue` | Không chép, file rỗng |
| `assets/hero.png`, `vite.svg`, `vue.svg` | Không chép, ảnh mẫu của Vite |
| `types/eslint-plugin-check-file.d.ts` | Không chép, bản 3.3 đã có sẵn kiểu |
| `styles/utilities/button.css` | Không chép, nút dùng antdv-next |

### Phương án đã bỏ

Chia theo nghiệp vụ (`src/modules/`): đã bỏ ngày 28/12/2026.

## 7. Dựng dự án base-portal

**Trạng thái:** đã cài và cấu hình khung (29/12/2026), chưa chép từ vue-3-base

Dự án mới tại `D:\VISUAL_CODE\BASE\base-portal`. Tạo Vue + Vite từ đầu, cài lần lượt từng thứ, xong mới chép code cần dùng từ vue-3-base. Không sửa gì trong vue-3-base.

### Bộ lệnh (đã duyệt, đã chạy 29/12/2026)

Chạy bằng PowerShell tại `D:\VISUAL_CODE\BASE\base-portal`. Cần Node 20.19+, 22.13+ hoặc 24 (máy đang có 24.18). Đã chạy thử đủ các lệnh trong thư mục tạm, không lỗi.

```powershell
# 1. Vue + Vite + TypeScript (tạo ở thư mục tạm rồi chuyển ra, không đụng tới docs/)
npm create vite@latest vite-tmp/base-portal -- --template vue-ts --no-interactive
Move-Item vite-tmp\base-portal\* .
Remove-Item vite-tmp -Recurse
git init
npm install

# 2. ESLint, Prettier, dùng lại cấu hình của vue-3-base
npm install -D eslint eslint-plugin-vue typescript-eslint vue-eslint-parser eslint-config-prettier eslint-plugin-check-file jiti prettier
Copy-Item ..\vue-3-base\eslint.config.ts, ..\vue-3-base\.prettierrc.json .

# 3. Tailwind 4
npm install -D tailwindcss "@tailwindcss/vite"

# 4. antdv-next (khóa đúng phiên bản), icon Tabler
npm install --save-exact antdv-next@1.9.0 "@antdv-next/cssinjs"
npm install "@tabler/icons-vue"

# 5. Router, Pinia
npm install vue-router pinia pinia-plugin-persistedstate

# 6. axios, dayjs
npm install axios dayjs

# 7. Validate
npm install vee-validate "@vee-validate/yup" yup

# 8. Biểu đồ
npm install --save-exact apexcharts@4.7.0 vue3-apexcharts@1.8.0

# 9. Skill antdv-next cho Claude Code, khóa ở bản ứng với 1.9.0
npx -y skills@1.12.2 add "antdv-next/skills#f90245ea497508ee44d51240947ce6427f7254ad" -s antdv-next -a claude-code -p --copy -y
```

Sau khi cài thì cấu hình:

| File | Việc |
|---|---|
| `vite.config.ts` | Tailwind, đường dẫn `@/`, cổng `VITE_DEV_PORT`, proxy `/api` theo `VITE_API_PROXY_TARGET` (`.env` cũ có nhắc proxy nhưng chưa làm) |
| `tsconfig.app.json` | Thêm `paths` cho `@/*`, thêm `vueCompilerOptions` ở mục 8 |
| `eslint.config.ts` | Nối `eslint-config-prettier`, đặt `vue/html-self-closing` với `html.void: 'any'`, thêm luật chặn import ở mục 6 |
| `package.json` | Thêm `lint`, `format`, `type-check`, `tokens`. Bỏ `tokens:watch` vì script chưa có phần theo dõi file |
| `index.html` | `lang="vi"`, tên trang, favicon, font Inter |
| `main.ts`, `App.vue`, `main.css` | Theo mẫu bên dưới |
| File mẫu của Vite | Xóa `HelloWorld.vue`, `style.css`, ảnh trong `src/assets`, `public/icons.svg` |

### Source ngay sau khi cài và cấu hình

Chỉ có khung tối thiểu, chưa chép gì trong `src/` của vue-3-base. Đã dựng thử: type-check, lint, build đều đạt.

```text
base-portal/
├─ .claude/skills/antdv-next/    Skill cho AI
├─ .vscode/
├─ docs/                         Giữ nguyên
├─ public/favicon.svg
├─ src/
│  ├─ main.ts                    Gắn Pinia, router
│  ├─ App.vue                    StyleProvider, AConfigProvider, AApp, RouterView
│  ├─ router/index.ts            Một route '/'
│  ├─ views/app/DashboardView.vue  Trang tạm, có một nút antdv-next
│  └─ assets/styles/main.css     Thứ tự @layer, import Tailwind
├─ .gitignore, .prettierrc.json, eslint.config.ts
├─ index.html, vite.config.ts, tsconfig*.json
└─ package.json, package-lock.json, skills-lock.json, README.md
```

- Chưa tạo các thư mục còn lại của mục 6. Có file đầu tiên thì mới tạo, vì git không lưu thư mục rỗng.
- Ở bước này `main.css` dùng `@import 'tailwindcss' source('../../')`. Các phần `tailwind.css`, `scrollbar.css`, `antdTheme`, `AppToast` trong mẫu bên dưới, cùng lệnh `tokens`, `.env` và favicon riêng, thêm ở bước chép.

Sau đó mới chép code từ vue-3-base theo các danh sách bên dưới.

### Mẫu cấu hình hoàn chỉnh

Cấu hình thứ tự CSS (cho bước 3 và 4, bắt buộc): nếu thiếu, CSS của antdv-next đè lên class Tailwind. Đã thử trên nút: `bg-red-600`, `rounded-none` không ăn, có cấu hình thì ăn đúng.

```css
/* main.css */
@layer theme, base, antd, components, utilities;
@import './tailwind.css';
@import './utilities/scrollbar.css';
```

```vue
<!-- App.vue -->
<StyleProvider layer>
  <AConfigProvider :locale="viVN" :theme="antdTheme">
    <AApp>
      <AppToast />
      <RouterView />
    </AApp>
  </AConfigProvider>
</StyleProvider>
```

- `tailwind.css` do script sinh ra đã có `@import "tailwindcss"`, không import lần nữa. Sửa script thêm `source("../../")` để Tailwind chỉ quét `src/`. Đã thử: mặc định nó quét cả `docs/` và `.claude/`, sinh class thừa.
- Theme antdv-next chỉ nhận mã hex. `tokens.json` đang để 4 màu trạng thái dạng `{color.green.500}`, đưa vào theme thì ra màu đen, phải đổi sang hex. `antdTheme.ts` sinh cả font để chữ trong component khớp phần còn lại.
- Dưới 768px: thêm `component-size="large"` và theme vùng bấm 44px như demo v4.
- Không cần `antdv-next/dist/reset.css`, Tailwind đã có phần reset riêng.
- `BaseChart` truyền `height` qua props của ApexCharts, không dùng class Tailwind để đặt chiều cao.
- Biểu đồ khá nặng, chỉ tải ở màn có biểu đồ bằng `defineAsyncComponent`.

Phiên bản đã cài thử cùng nhau (28/12/2026):

| Gói | Phiên bản | Ở vue-3-base |
|---|---|---|
| vite | 8.4 | 6.4 |
| vue | 3.5 | 3.5 |
| typescript | 6.0 (không lên 7, `typescript-eslint` chưa hỗ trợ) | 6.0 |
| vue-router | 5.7 | 4.6 |
| pinia | 4.1 | 4.0 |
| antdv-next | 1.9 | không có |
| tailwindcss | 4.3 | 4.3 |
| eslint | 10.17 | 9 |
| eslint-plugin-check-file | 3.3 | 2.8 |
| apexcharts, vue3-apexcharts | 4.7.0, 1.8.0 | không có |

Đã dựng thử trong thư mục tạm gồm cài, cấu hình, chép và sửa phần khung: type-check và build đạt. Với API giả: validate, đăng nhập, cập nhật quyền, vào trang thiếu quyền thì sang 403 đều đúng. Chưa thử với backend thật.

### Chép từ vue-3-base

- Trong `src/`: theo nhãn ở mục 6.
- Ngoài `src/`: `.env`, `.env.development` (sửa địa chỉ API), `public/favicon/`, `.claude/skills/git`, `CLAUDE.md` (thêm quy tắc ở mục 6 để AI làm theo).
- Giữ quy tắc đặt tên, thứ tự thuộc tính của ESLint và cấu hình Prettier.
- Chép xong chạy `npm run format`.

Danh sách file bước này (30/12/2026, chờ duyệt). Chép bản đang có trên máy, gồm cả thay đổi chưa commit. Các `Base*` còn lại và màn Product làm ở bước sau.

| Số | Nhóm | File |
|---|---|---|
| 7.1 | Chép, gần như giữ nguyên | `scrollbar.css`, `ErrorForbidden403.vue`, `ErrorNotFound404.vue`, `constants/`: `httpStatus` (thêm 413), `regex`, `storage`; `utils/validators.ts` (thêm số điện thoại); `public/favicon/` |
| 7.2 | Chép và sửa | `assets/`: `icons/index.ts`; `BaseButton`, `BaseInput`; `LayoutAdmin`, `LayoutAuth`; `useApi`, `useAsync`, `useAuth`, `useToast`; `constants/`: `app`, `apiErrorCode`, `permission`, `router`, `text`; `router/` (3 file); `authService`; `userStore`; `types/`: `apiError`, `axios.d`, `toast`, `user`; `utils/permission.ts`; `LoginView`, `DashboardView`; `main.ts`, `App.vue` |
| 7.3 | Viết mới vì các file trên cần | `BaseIcon`, `BaseError`, `BaseSpin`, `BaseLoadingIcon`; `AppHeader`, `AppSidebar`, `AppToast`; `appStore`; `constants/`: `apiUrl`, `icon`; `authSchema`; `types/`: `common`, `router.d`; `utils/`: `token`, `dayjs`, `date`, `format`, `download`. Đã có sẵn trong base-portal: `main.css`, `antdTheme.ts`, `utils/reportError.ts` |
| 7.4 | Không chép, khác cây thư mục đã chốt | `constants/index.ts`, `sort.ts`, `theme.ts`, `user.ts`: không nơi nào dùng. Màn nào cần thì thêm lúc đó |

Các file không chép khác đã ghi ở mục 6 (ảnh mẫu của Vite, `LayoutDefault.vue`, `button.css`, `eslint-plugin-check-file.d.ts`). Ngoài `src/`: tạo `.env`, `.env.development`, thêm luật ESLint và quy tắc gọi API vào `CLAUDE.md`.

Chép xong phải đạt: type-check, lint, build; chạy lại các tình huống đăng nhập, F5, quyền, HTTP 401, 403, 422 (toast thường), mất mạng với backend giả kiểu omni-chanel.

Khi sửa cần chú ý:

- Element Plus → antdv-next ở 5 file: `useToast.ts`, `types/toast.ts`, `assets/icons/index.ts` (sang Tabler), `main.css`, `constants/user.ts` (tên màu của tag).
- `BaseInput`, `BaseButton` bọc component của antdv-next, giữ `useField` và các props `label`, `variant` đang dùng.
- `constants/app.ts`: định dạng ngày `dd/MM/yyyy` → `DD/MM/YYYY`, `TOAST_DURATION` → `3`, bỏ `SIDEBAR_COLLAPSED_BREAKPOINT = 1024` (menu dùng mốc 1200px ở mục 2).
- Tên component trong template viết PascalCase (`<AInput>`, `<RouterView />`).

### Lỗi của vue-3-base, sửa khi chép để không mang sang

- `authService.ts` gọi `useApi()` ở đầu file, `router/auth.ts` import tĩnh: nạp `useApi` trước router là lỗi `Cannot access 'api' before initialization` (đã thử). Sửa theo quy tắc 4 và 5 của mục 6.
- `HTTP_TIMEOUT` khai báo 30 giây nhưng `useApi` ghi cứng 15 giây.
- `skipError`, `silentDuplicate` khai báo ở hai nơi, chỉ giữ trong `axios.d.ts`.
- Phần chặn route đang bị comment: bật lại và viết gọn.
- `useApi`: gửi hai lần cùng một request thêm mới thì backend tạo hai bản ghi, vì chỉ hủy được phía trình duyệt; lỗi HTTP không kèm câu báo thì im lặng (đã thử, sửa theo 5.2d, 5.9).
- `useApi`: xóa key request bị lệch, `silentDuplicate` chưa có tác dụng, lỗi nghiệp vụ có thể hiện toast hai lần.
- 401 khi đăng nhập không hiện thông báo gì; chưa có refresh token.
- `cancelAllRequests` và đóng toast chạy cả khi chỉ đổi query trên URL. Đổi thành `cancelReadRequests`, chỉ chạy khi đổi trang.
- Chú thích trong `apiError.ts`, `useAuth.ts`, `httpStatus.ts` hướng dẫn màn hình tự báo lỗi, ngược quy tắc mới. Sửa khi chép, vì AI đọc sẽ làm theo.
- Còn 5 lỗi TypeScript, 13 lỗi ESLint, 29 file chưa đúng Prettier (đo 28/12/2026).
- ESLint chưa nối `eslint-config-prettier` dù đã cài.

### Kế hoạch thực hiện (chốt 30/12/2026)

| GĐ | Việc | Xong khi |
|---|---|---|
| 0 | Chốt nốt các mục, gửi kế hoạch cho anh Hoàn | Không còn mục chờ chốt (xong 30/12/2026) |
| 1 | Nền: hằng số, kiểu, `useApi`, `useAsync`, `useToast`, router, store, đăng nhập, phân quyền | Gọi được API thật hoặc giả, đủ các ca lỗi |
| 2 | Khung trang: `LayoutAdmin`, `AppHeader`, `AppSidebar`, trang 403, 404 | Chạy đúng 7 độ rộng màn hình |
| 3 | Component: làm trước các `Base*`, `common/` mà màn Product cần, sau đó làm nốt | Lint, type-check đạt, có trang thử |
| 4 | Màn mẫu Product (danh sách, thêm, sửa) và dashboard thật | Đủ CRUD, phân quyền, responsive |
| 5 | Tài liệu và skill cho AI, thử cho AI làm một màn mới | AI làm đúng quy tắc không cần sửa tay |
| 6 | Kiểm tra trên điện thoại và backend thật, báo cáo anh Hoàn | Có báo cáo |

Mỗi giai đoạn commit một lần, chỉ khi được bảo.

## 8. Dùng AI với antdv-next

**Trạng thái:** chốt (29/12/2026). Đã viết `CLAUDE.md`, đã bật type-check chặt.

Đề xuất: skill trong dự án, `CLAUDE.md` chỉ thẳng tới file docs, và type-check chặt để bắt prop bịa.

| Cách | Dùng? | Lý do |
|---|---|---|
| Skill `antdv-next/skills` | Có | Đúng bản 1.9.0, khóa được phiên bản |
| MCP (`@antdv-next/cli` 1.0.5) | Chưa | Từ 1.0.5 (28/12/2026) đã có dữ liệu 1.9.0, nhưng cùng nội dung với skill, thêm một server phải chạy |
| CLI | Khi cần | Không cài vào dự án. `antdv lint` ở 1.0.5 vẫn chưa kiểm tra gì |
| `design.md` | Khi vẽ giao diện bằng AI | Mô tả màu, cỡ chữ, khoảng cách mặc định, dành cho công cụ thiết kế |
| `antdv setup` | Không | Ghi file vào dự án kể cả khi chạy `--dry-run` |
| llms.txt, docs trên web | Không | Tốn ngữ cảnh hơn, không chọn được phiên bản |

### Type-check chặt

```json
"vueCompilerOptions": { "strictTemplates": true, "fallthroughAttributes": true }
```

- Mặc định `vue-tsc` bỏ qua prop không tồn tại. Có cấu hình này thì bắt được cả ở antdv-next lẫn `Base*` (đã thử 4/4).
- Phải bật cả hai. Thiếu `fallthroughAttributes` thì `@click`, `placeholder` truyền qua `Base*` bị báo nhầm.
- Prop cũ (deprecated) thì vẫn không bắt được, phải xem trong `.d.ts`.

### Quy tắc cho AI

Nằm trong `CLAUDE.md` ở gốc dự án, sửa trực tiếp ở đó. Không cài skill `vue` của Antfu: phần lớn là kiến thức Vue cơ bản, chỉ lấy vài quy tắc.

### Quy trình làm một màn

1. Đưa AI mô tả màn hình, API và một màn mẫu gần giống.
2. AI liệt kê component, trường dữ liệu, luật validate. Người duyệt rồi mới viết code.
3. AI tra docs phần chưa có trong code, viết theo thứ tự types → service → composable → view.
4. Chạy type-check, lint.
5. Mở trình duyệt thử ở cỡ điện thoại và máy tính.

Lưu ý:

- Không trông chờ skill tự kích hoạt, nên `CLAUDE.md` phải ghi đường dẫn.
- Commit `.claude/skills/antdv-next/` và `skills-lock.json` (1.098 file, 4,6 MB) để cả team dùng cùng bản.
- Nâng antdv-next thì cài lại skill ở commit tương ứng.
- Chưa thử trên một phiên Claude Code làm màn thật.

## Lịch sử cập nhật

- 28/12/2026: tạo file, chốt thư viện UI, thêm các mục 2, 3, 4 ở trạng thái pending.
- 28/12/2026: thêm mục 5, 6 ở trạng thái pending.
- 28/12/2026: chốt dayjs + 2 plugin (mục 5).
- 28/12/2026: thêm mục 7 sau khi đọc vue-3-base.
- 28/12/2026: chốt cấu trúc thư mục theo nghiệp vụ (mục 6).
- 28/12/2026: thêm toast dùng `message` của antdv-next (mục 5).
- 28/12/2026: chốt validate dùng VeeValidate + Yup (mục 3).
- 28/12/2026: chi tiết từng thư mục kèm file ví dụ (mục 6).
- 28/12/2026: mobile vẫn pending, ghi các bản đã thử (mục 2). Thêm đề xuất tách component base và common (mục 6).
- 28/12/2026: mở rộng mục 2 từ mobile sang responsive: mốc cỡ màn, cách làm theo loại màn, đề xuất demo v4.
- 28/12/2026: chốt responsive theo demo v4 (mục 2).
- 28/12/2026: chốt phân quyền động, khai báo quyền bằng file hằng số key → chuỗi backend lưu, bỏ hướng loại tài khoản (mục 4).
- 28/12/2026: base-portal là dự án riêng. Chuyển file này từ `vue-3-base/docs` sang, sửa mục 4 đến 7 theo hướng dự án mới.
- 28/12/2026: chốt cách dựng: tạo Vue + Vite mới, cài từng thứ rồi mới chép (mục 7). Đổi đề xuất biểu đồ từ ApexCharts sang ECharts vì giấy phép (mục 5).
- 28/12/2026: chốt ApexCharts (mục 5). Viết bộ lệnh dựng base, chờ duyệt (mục 7).
- 28/12/2026: khóa ApexCharts ở bản MIT cuối cùng, 4.7.0 (mục 5, 7).
- 28/12/2026: bỏ cấu trúc theo nghiệp vụ `src/modules/`, viết lại mục 6 theo loại file như vue-3-base, chờ chốt.
- 28/12/2026: chốt cấu trúc theo loại file, gồm cả `components/base` và `components/common` (mục 6).
- 28/12/2026: rà lại toàn bộ plan, dựng thử trong thư mục tạm. Sửa nhãn chép file, toast, mốc màn hình, màu theme, luồng `me()`; bổ sung cấu hình còn thiếu, `git init` và skill antdv-next vào bộ lệnh (mục 1, 2, 4 đến 7).
- 28/12/2026: thêm cây source ngay sau khi cài, chưa dựng các thư mục khác (mục 7).
- 28/12/2026: thêm `BaseIcon` và bảng cỡ icon (mục 6).
- 28/12/2026: chốt quy tắc chỉ dùng icon qua `BaseIcon`, khai báo theo ý nghĩa trong `assets/icons/index.ts` (mục 6).
- 28/12/2026: thêm mục 8 cách dùng AI với antdv-next, khóa antdv-next 1.9.0 và skill cùng bản trong bộ lệnh (mục 7).
- 28/12/2026: chốt `Base*` truyền props xuống component antdv-next bằng `$attrs` (mục 6).
- 28/12/2026: thêm đề xuất cách làm màn CRUD thống nhất, chờ chốt (mục 6).
- 28/12/2026: chốt file `<tên>.constant.ts` cạnh màn hình; thêm đề xuất Product làm màn mẫu CRUD (mục 6).
- 28/12/2026: chốt component riêng của tính năng nằm trong `views/app/<tính năng>/components/`, bỏ `components/<tính năng>/` (mục 6).
- 28/12/2026: chốt Product làm màn mẫu CRUD (mục 6).
- 28/12/2026: bỏ `ProductFilter`, ô lọc đặt thẳng trong màn danh sách (mục 6).
- 28/12/2026: chốt bộ icon Tabler (mục 5, 6), thêm vào bộ lệnh và bỏ cài thẳng `@antdv-next/icons` (mục 7).
- 28/12/2026: thêm mục "Làm tiếp từ đâu", gom các mục còn chờ chốt.
- 29/12/2026: duyệt và chạy bộ lệnh, xóa file demo của Vite, cấu hình khung (mục 7). Chốt các thư viện còn lại (mục 5). Cách dùng quyền chưa chốt, đang trình bày lại (mục 4).
- 29/12/2026: sửa mục 8, CLI/MCP 1.0.5 đã có dữ liệu antdv-next 1.9.0; thêm `design.md`.
- 29/12/2026: chốt và làm xong mục 8. Chốt tên hàm từ hai từ trở lên. Đề xuất viết lại `useProduct`, đổi cỡ icon theo cỡ chữ antdv-next (mục 6).
- 29/12/2026: bỏ quy tắc tên hàm khỏi `CLAUDE.md`, sẽ nằm trong skill riêng của người dùng.
- 29/12/2026: chốt phân quyền, tên hàm service, cỡ icon. Bỏ `useTable`, giữ `useProduct`, vẽ luồng gọi API. Thêm danh sách `Base*` bọc gần như toàn bộ, chờ chốt (mục 4, 6).
- 29/12/2026: chốt gọi `me()` một lần khi mở app (mục 4). Đề xuất khung trang `PageList`, `PageForm` trong `common/`, tách màn thêm và sửa (mục 6).
- 29/12/2026: chốt danh sách `Base*` và khung trang `PageList`, `PageForm`, `PageHeader`, `ProductForm` (mục 6). Chạy thử vue-3-base với API giả: khi lỗi, thông báo bị gọi hai lần, Element Plus gộp thành một thông báo kèm số 2.
- 29/12/2026: đổi đề xuất `run()` từ `true`/`false` sang `{ success, data }`, thêm 5.2d chống gửi trùng, bổ sung điều kiện cho 5.2c sau khi thử các tình huống lỗi (mục 6).
- 29/12/2026: gom đề xuất xử lý kết quả API thành ba tầng 5.4, `useApi` báo cả lỗi lẫn thành công, màn hình chỉ lo bước tiếp theo, chờ chốt (mục 6).
- 29/12/2026: thử cách chia ba tầng với các hành động thật của omni-chanel (5.5). Vá gửi nhiều file, tải file lỗi, giữ toast khi chuyển trang, trang chi tiết tải lỗi. Thêm 3 câu cần hỏi backend (mục 6).
- 29/12/2026: thử HTTP 200 nhưng `code` khác 0 (5.6). Chuyển `skipError` từ service sang màn hình. Vá mã hết phiên, không có quyền nằm trong `code`. Thêm câu hỏi 4 cho backend (mục 6).
- 29/12/2026: rà omni-chanel để kiểm tra độ đáp ứng (5.7). Vá 7 ca, thêm 5.5i, 5.5k, 5.5l, nới hai luật ESLint ở 5.4d, thêm câu hỏi 5 và 6 cho backend (mục 6).
- 29/12/2026: thử base mới với các kiểu trả về của backend omni-chanel (5.8), đáp ứng được. Sửa lại: HTTP 422 là gói dịch vụ hết hiệu lực, không phải tài khoản bị khóa.
- 29/12/2026: subagent review độc lập phần xử lý lỗi, nêu 26 điểm. Đã sửa trong bản thử và chạy lại: đổi 5.2d sang gộp request trùng, thêm 5.2e, 5.2f và bảng lỗi HTTP 5.9, `is()` và `skipError` nhận cả HTTP status. Không sửa: `code` dạng chuỗi, file tải về bị sai kiểu nội dung, vì omni-chanel không có hoặc cũng như vậy.
- 30/12/2026: chạy thử với backend giả đúng cấu trúc omni-chanel, 29 tình huống qua giao diện. Thêm 5.10, sửa cách lấy câu báo ở 5.9, thêm luật ESLint cấm viết số vào 5.4d. Chạy lại bộ thử của subagent: 137 kết quả, không có ca nào kém đi.
- 30/12/2026: chốt cách gọi API và xử lý kết quả (5.2, 5.4 tới 5.10), `BaseError`, bỏ mã lỗi mẫu. Lập danh sách file chép 7.1 tới 7.4, chờ duyệt.
- 30/12/2026: thêm 5.11, xử lý khi tải dữ liệu lỗi ở form.
- 30/12/2026: đọc hướng dẫn của các design system, sửa 5.11: ô chọn báo lỗi ngay dưới ô, lưu lỗi thì gắn vào ô bằng `setFieldError`, không khóa nút. Bỏ đề xuất khung lỗi trên nút Lưu.
- 30/12/2026: chốt 5.11a tới 5.11e.
- 30/12/2026: chốt loading và khung xám (5.12). Thêm `LoadingIcon`, `SkeletonTable`, `SkeletonForm` vào cây thư mục, thêm `BaseSpin`, `LoadingIcon` vào 7.3. Thêm 5.13 (toast khi lỗi đã hiện tại chỗ), chờ chốt.
- 30/12/2026: chốt vị trí các file loading: `base/BaseLoadingIcon` (trước là `LoadingIcon`), `common/SkeletonTable`, `common/SkeletonForm`. `BaseTable` dùng `SkeletonTable`, `PageForm` dùng `SkeletonForm`. ESLint thêm một ngoại lệ cho `SkeletonTable`.
- 30/12/2026: chốt khuôn nội dung 1600px, lề trong 24px (2.9) và chỉ phần nội dung cuộn (2.10). Đưa các đề xuất responsive còn lại (2.2, 2.5 tới 2.8) vào bảng chờ chốt.
- 30/12/2026: chốt chia việc giữa Tailwind và antd cho responsive (2.11): Tailwind là chính, antd chỉ dùng cho cột bảng, `Descriptions`, `useScreen`, `Drawer`. Không dùng `Row`/`Col` (quy ước, không chặn bằng ESLint), bỏ qua mốc `xxxl`.
- 30/12/2026: thêm 5.14 (bắt lỗi chung, mã lỗi cho người dùng). Đã làm phần bắt lỗi trong base-portal, chờ chốt nơi nhận lỗi.
- 30/12/2026: 401 hết phiên cũng hiện câu của backend như các lỗi khác (trước là câu cố định "Phiên đăng nhập đã hết hạn", nay chỉ dùng khi backend không gửi câu).
- 30/12/2026: chốt hết các mục chờ: responsive 2.2, 2.5 tới 2.8; 5.13; lỗi 5xx ghi về hệ thống; nơi nhận lỗi 5.14d; sửa cây thư mục 6.2 tới 6.7 (bỏ 6.5); danh sách file chép 7.1 tới 7.4; màu; gộp bảng luật ESLint, bỏ 2 luật thành quy ước; backend giữ như omni-chanel; kế hoạch 6 giai đoạn. Commit lần đầu `330e295`.
- 30/12/2026: chép luồng gọi API sang base-portal: hằng số, kiểu, `useApi`, `useAsync`, `useToast`, service, `useProduct`, đăng nhập, router, phân quyền, màn Product, menu theo quyền. 401 hiện câu của backend, 5xx ghi qua `reportError`. Thêm luật ESLint cấm `useApi`, `axios` trong màn hình và bắt buộc ghi lý do khi tắt luật. Chạy đúng 32/32 trường hợp với backend giả.
- 30/12/2026: bỏ popup "gói dịch vụ hết hiệu lực" khi gặp HTTP 422 (quy ước riêng của backend omni-chanel). Xóa `useServiceExpired.ts`, `ServiceExpiredModal.vue`. 422 xử lý như lỗi 4xx khác.
- 30/12/2026: đổi toast sang vue-sonner 2.1.0 (so với vue-toastification: bản Vue 3 vẫn là rc từ 2021, ngừng cập nhật từ 2022). `useToast` giữ nguyên cách gọi, `AppToast` thành `<Toaster>`, màu lấy từ `main.css`.
- 30/12/2026: thêm `BaseToast` làm giao diện toast, bỏ `rich-colors` và khối màu vue-sonner trong `main.css`. Toast có mã lỗi cũng hiện 3 giây.
- 30/12/2026: thêm cờ `VITE_AUTH_DISABLED` để tắt đăng nhập khi chạy dev (bản build không bị ảnh hưởng), bật lại đoạn kiểm tra đăng nhập trong router. `checkPermissions` gọi lại `userStore.hasPermission`, không lặp logic.
- 30/12/2026: dọn `constants`, `utils`: bỏ ghi chú đầu file `apiErrorCode.ts`, `httpStatus.ts` (có ví dụ sai), `permission.ts`; `PERMISSION` chỉ còn `PRODUCT_*` làm mẫu; bỏ `APP_VERSION`, `MAX_UPLOAD_SIZE` (mỗi màn tự đặt); `DATE_FORMAT` đổi sang cú pháp dayjs `DD/MM/YYYY`; `utils/dayjs.ts` bật `customParseFormat`, `utc`, tiếng Việt như đã chốt; tiêu đề tab là "`meta.title` | `APP_NAME`" (`APP_NAME = 'Base Portal'`). Giữ `HTTP_STATUS` đủ các mã, kể cả 422.
- 30/12/2026: giữ `constants/regex.ts` (sửa ghi chú: mọi regex khai báo ở đây), giữ `utils/validators.ts` và `getProductReport` (mẫu API `page, size`); bỏ `DEFAULT_LOCALE`, `SUPPORTED_LOCALES` (chưa dùng i18n).
- 30/12/2026: menu trong `LayoutAdmin` khai báo `key: RouteName` (gõ sai tên route là báo lỗi). Bỏ 5 kiểu không cần: `ApiErrorCode`, `HttpStatus` (backend có thể trả mã ngoài danh sách), `RoutePath` (chuyển trang bằng tên), `StorageKey`, `RegexKey`.
- 30/12/2026: menu trái luôn hiện từ 992px (trước là 1200px), dưới 992px mới mở bằng nút ☰. Layout admin đổi sang sidebar trắng có logo, menu 2 cấp (`AppSidebarMenu.vue`), header có tìm kiếm, thông báo, avatar.
- 30/12/2026: viết lại `BaseButton`: `variant` = primary | outline | text | link (bỏ `secondary` vì trùng `outline`), `danger` thành prop riêng, thêm `icon`, `iconPlacement`, `iconOnly` (label thành chú thích và aria-label), `size`, `to` (ra thẻ a có href, Ctrl + bấm mở tab mới). Màn Sản phẩm: Thêm và Sửa dùng `to`, Xóa là `outline` + `danger`.
- 30/12/2026: chốt quy tắc style BEM + `@apply` (ghi trong CLAUDE.md). Đã thử: `@reference '@/assets/styles/main.css'` trong `<style scoped>` chạy được cả màu theme, `hover:`, `md:`. 17 file `.vue` hiện viết class Tailwind trong template, chưa chuyển.
- 30/12/2026: bỏ tiền tố `A` khi import component antdv-next (`Button`, không `AButton`), sửa 14 file. Thêm luật ESLint cho `views/` và `components/common/`: chỉ `import type` từ antdv-next, cấm thẻ `button`, `input`, `select`, `textarea`, `table`. `PageError` dùng lại `BaseError`. Ô lý do từ chối ở màn Sản phẩm tạm giữ `textarea` (có ghi chú tắt luật) vì chưa có `BaseTextarea`.
- 30/12/2026: `BaseButton` chỉ còn 2 `variant`: `primary` (nền màu) và `secondary` (nền trắng, có viền); bỏ `outline`, `text`, `link`. `danger` vẫn là prop riêng.
- 30/12/2026: thêm quy tắc comment vào CLAUDE.md (chỉ ghi khi lý do không đọc ra từ code). Bỏ 58 dòng comment trong 14 file của `src/components`, giữ `@vue-expect-error` trong `BaseInput`. Bản trước khi bỏ lưu ở scratchpad `flow/components-truoc-bo-comment`.
- 30/12/2026: `BaseButton` bỏ các prop chỉ truyền thẳng xuống `Button` (`danger`, `size`, `iconPlacement`, `loading`, `disabled`, `block`), đi qua `$attrs`, vẫn được kiểm tra kiểu nhờ `fallthroughAttributes`. Còn lại: `label`, `variant`, `icon`, `iconOnly`, `type`, `to`, `permission`.
- 30/12/2026: `BaseButton` bỏ `to`, chỉ `emit('click')`; chuyển trang do màn gọi `router.push` trong `@click`.
- 30/12/2026: thêm 38 component theo cây thư mục (5 subagent chạy song song): 35 file `components/base/` (ô nhập, ngày giờ, upload, hiển thị, điều hướng, popup) và `ModalConfirm`, `ModalDelete`, `ModalReason` trong `components/common/`. Thêm icon `upload`, kiểu `Dayjs` export từ `utils/dayjs.ts`. Type-check, lint, build đạt; 38 file nạp được trên trình duyệt, chưa dựng thử giao diện từng cái. Chưa làm `AppHeader`, `AppSidebar` (trùng phần menu, thanh trên đã có). Còn chờ chốt: giá trị ngày giờ là object Dayjs hay chuỗi; `ModalReason` có bắt buộc lý do; số cột mặc định `BaseDescriptions` (1/1/2/3); định dạng số `BaseStatistic`; câu chung (Không tải được danh sách, Thử lại) đưa vào `constants/text.ts`.
- 30/12/2026: bỏ `constants/icon.ts`; bảng cỡ icon `iconSize` (sm 14, md 16, lg 20, xl 24) đặt trong `BaseIcon.vue`, `AppSidebarMenu` import từ đó.
- 30/12/2026: chuyển 22 file `.vue` sang BEM + `@apply` (base 8, common 5, layouts 3, views 6), đổi tên class chưa đúng BEM (`loading-icon`, `base-skeleton-line`, `sidebar-menu`, `page-form-grid`, `base-filter-open`, `is-closed`...). Thêm luật ESLint `vue/no-restricted-class` chặn class Tailwind trong template. Giữ CSS tay ở `v-bind()` (`AppSidebarMenu`) và `@keyframes`. Bản trước khi chuyển lưu ở scratchpad `flow/src-truoc-bem`.
- 30/12/2026: làm lại màn danh sách Sản phẩm theo mẫu. `PageList` thành khung card (header, thanh công cụ, bộ lọc mở bằng nút Lọc, bảng). `PageHeader` có breadcrumb tự dựng từ `meta.title` và `meta.parent` của route (thêm `parent` vào `RouteMeta`, màn Thêm/Sửa trỏ về Danh sách), trang Tổng quan luôn đứng đầu. Thêm `BaseSearchInput` (tìm khi Enter hoặc xóa), `utils/format.ts` (`formatCurrency`, `formatDate`), icon `download`, `filter`, `more`. Bảng: ô chọn nhiều dòng và Xóa nhiều mục, cột ảnh + tên, danh mục, thương hiệu, giá, tồn kho (tag), ngày tạo, sắp xếp phía server, menu ⋯ (Sửa, Từ chối, Xóa) theo quyền; dùng `ModalDelete`/`ModalReason`. `Product` thêm `imageUrl`, `category`, `brand`, `stock`, `createdAt`; `ProductPayload` chỉ còn `name`, `price`. Service thêm `deleteProducts`, `exportProducts` (API giả định: `DELETE /products` body `{ids}`, `GET /products/export`). `BaseTable` thêm `scroll.x` để bảng cuộn ngang thay vì tràn, tiêu đề cột không xuống dòng. Mỗi trang mặc định `DEFAULT_PAGE_SIZE` (20).
- 30/12/2026: menu trái đổi thành nhóm "Quản lý kho" gồm "Sản phẩm" (danh sách) và "Cấu hình". Bỏ mục "Thêm mới" và nhãn NEW, bỏ luôn phần hiển thị badge trong `AppSidebarMenu` vì không còn chỗ dùng. Thêm route `INVENTORY_SETTING` (`/inventory/settings`) và màn mẫu `views/app/inventory/InventorySettingView.vue` (ngưỡng cảnh báo sắp hết hàng, cho phép bán khi hết hàng; Lưu chỉ hiện toast vì chưa có API).
- 30/12/2026: làm màn Thêm/Sửa sản phẩm theo kiểu màn danh sách, trường lấy theo mẫu `FormAddOA.vue` của omni-chanel (mã chỉ số, tên không ký tự đặc biệt, chọn danh mục bắt buộc, radio làm hiện/ẩn trường, chọn ngày không cho ngày đã qua, trường không bắt buộc). `PageForm` thành card: header có breadcrumb, thân form lưới 1/2/3 cột, chân có nút Hủy/Lưu (trên điện thoại dính đáy). Các trường: Mã, Tên, Danh mục, Thương hiệu, Giá, Hình thức bán (Bán ngay → Tồn kho; Đặt trước → Ngày mở bán), Mô tả. Thêm prop `required` (dấu *) cho BaseInput, BaseSelect, BaseInputNumber, BaseRadioGroup, BaseDatePicker. Thêm `REGEX.DIGITS`, `REGEX.NO_SPECIAL_CHARACTER`; `constants/product.ts` (`PRODUCT_CATEGORIES`, `SALE_TYPE`, `SALE_TYPE_OPTIONS`, `PRODUCT_LIMIT`). `Product` thêm `code`, `saleType`, `openSaleAt`, `description`; `ProductPayload` = Product bỏ `id`, `imageUrl`, `createdAt`. Danh sách hiện tag "Đặt trước". Chạy dev không backend: Lưu chỉ hiện toast rồi về danh sách.
- 31/12/2026: `BaseTable` mặc định hiện "Hiển thị 1–20 trên 36 bản ghi" ở bên trái, cùng hàng với phân trang (ẩn trên điện thoại vì phân trang dạng rút gọn). Màn nào cần khác thì truyền `pagination.showTotal`. Còn chờ chốt: bộ lọc hiện sẵn trên máy tính / drawer trên điện thoại, cột STT.
- 31/12/2026: ô chọn số dòng mỗi trang ("20 / trang") chuyển sang bên trái, ngay sau dòng tổng bản ghi; nút chuyển trang ở bên phải.
- 31/12/2026: phân trang của `BaseTable` thêm nút « (trang đầu) trước nút ‹ và » (trang cuối) sau nút ›, mờ đi khi đang ở trang đó, có cả trên điện thoại. `BaseTable` khai báo emit `change` và nhớ bộ lọc/sắp xếp lần cuối để hai nút này giữ nguyên thứ tự sắp xếp. Icon mới `first`, `last`.
- 31/12/2026: chọn dòng trong `BaseTable` theo logic omni (`VOldTable`): prop `showCheckbox` (mặc định false) + `v-model:selected` (danh sách bản ghi, giữ cả bản ghi ở trang khác); ô tiêu đề chỉ chọn/bỏ các dòng của trang đang xem, chọn một phần thì hiện dấu gạch (4b, mặc định antd); đổi trang giữ lựa chọn; nhận dòng theo `rowKey` (mặc định `id`). Chọn dòng không làm đổi giao diện nào khác; thanh "Đã chọn", nút Hủy, bỏ chọn sau thao tác là việc của từng màn (màn đổi bằng cách gán `selected`). Màn Sản phẩm bỏ chọn khi tìm kiếm/lọc (6b); bỏ Xóa nhiều mục cùng `deleteProducts`/`removeMany`. Thêm prop `sortable` cho `BaseTable`: mặc định tắt, `true` thì mọi cột có `dataIndex` sắp xếp được, hoặc mảng key cột; các màn không tự ghi `sorter` trong cột nữa.
- 31/12/2026: `BaseTable` luôn có cột số thứ tự (tiêu đề hiển thị "STT"), bật/tắt bằng prop `showIndex` (mặc định true). Số đánh nối tiếp theo trang: `(current - 1) * pageSize + index + 1`. Hiện cả trên điện thoại.
- 31/12/2026: phân trang `BaseTable` theo mẫu: ‹ « số trang » › rồi ô số dòng (bỏ chữ "/ trang") bên trái, "Hiển thị a đến b trong số N mục" bên phải; giữ nút mũi tên mặc định của antd, không đổi thành chữ Trước/Sau. Page header: icon lấy theo menu sidebar (trang con dùng icon nhóm), tên trang chính là breadcrumb (nhóm menu / trang cha / trang hiện tại), bỏ tiêu đề riêng và prop `title` ở `PageHeader`, `PageList`, `PageForm`, `ProductForm`; bỏ mục Tổng quan đầu breadcrumb. Cấu hình menu tách ra `constants/menu.ts`, hàm `isMenuParent` ở `utils/menu.ts`.
- 31/12/2026: sửa phân trang: ‹ › (một mũi tên) là sang trang trước/sau, « » (hai mũi tên) là về trang đầu/tới trang cuối; cả 4 nút cùng kiểu, ô 32px, cùng cỡ icon Tabler, mờ khi không bấm được, nền xám khi rê chuột; ô số dòng cách nút › 16px.
- 31/12/2026: menu chia nhóm (`MenuGroup` trong `constants/menu.ts`, nhóm không `label` thì hiện thẳng); nhóm SHOWCASE gồm List, Form, Detail, Modal, Feedback, Upload, Dashboard, Phân quyền (route `/showcase/*`, bỏ Drawer theo yêu cầu); bỏ màn cấu hình kho cũ. Nhóm Quản trị/Báo cáo đang trỏ `ComingSoonView`. 7 màn showcase do subagent viết, chưa chạy type-check/lint (chờ người dùng ưng). Bản demo hướng dẫn: `docs/guide-demo.md`, chờ duyệt.
- 31/12/2026: sửa luồng API: (1) dữ liệu giả chuyển xuống tầng service: `services/mocks/<tên>Mock.ts` export object cùng kiểu với service thật (`typeof productApi`), `productService = IS_MOCK ? productMockService : productApi`; `mockRequest` giả lập trễ 300ms, toast thành công/lỗi như `useApi`; màn không còn nhánh `if (IS_AUTH_DISABLED)`. (2) tách cờ: `VITE_AUTH_DISABLED` chỉ tắt đăng nhập, `VITE_USE_MOCK` (`IS_MOCK`) bật dữ liệu giả, cả hai chỉ có tác dụng khi chạy dev. (3) xóa `getProductReport` và kiểu `ReportPagingResponse`. `BaseUpload`: kiểu `picture-card` hiện ô "+ Tải ảnh" (ẩn khi đủ `max-count`), kiểu `drag` hiện icon + câu kéo thả, còn lại giữ nút "Chọn file".
- 31/12/2026: duyệt khung hướng dẫn; viết bản đầy đủ vào `README.md` (thay README mẫu của Vite), xóa `docs/guide-demo.md`. 11 phần: chạy thử, công nghệ, showcase, cấu trúc thư mục, làm màn mới, gọi API (kèm mock), phân quyền, .env, build/deploy, quy ước, làm việc cùng AI.
