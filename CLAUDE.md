# Base portal

Vue 3.5 + TypeScript + Vite, antdv-next 1.9.0, Tailwind 4, Pinia, VeeValidate + Yup.
Quyết định và mục còn chờ chốt: `docs/brainstorming/base-portal-task.md`. Đọc trước khi thêm thư viện hoặc đổi cấu trúc.
Một số file nhắc dưới đây chưa được tạo, xem mục "Làm tiếp từ đâu" trong file trên.

## Làm việc

- Trả lời bằng tiếng Việt, giữ nguyên thuật ngữ chuyên môn thông dụng.
- Làm đúng phạm vi được giao. Không chắc thì nói không chắc, không bịa API, prop, số liệu.
- Màn mới: liệt kê component, trường dữ liệu, luật validate cho người dùng duyệt rồi mới viết code.
- Không viết comment khi code đã tự rõ nghĩa. Chỉ ghi khi lý do không thể đọc ra từ code (cách lách lỗi của thư viện, ràng buộc của backend), một dòng, nói vì sao chứ không kể code làm gì. `components/` không có comment, trừ chỉ thị cho công cụ như `eslint-disable`, `@vue-expect-error`.
- Viết xong chạy `npm run type-check` và `npm run lint`, báo kết quả thật. Không ép `any`, không tắt `strictTemplates`.

## Vue

- Luôn dùng `<script setup lang="ts">`. Không tách biến từ `defineProps`.
- Danh sách lấy từ API dùng `shallowRef`, gán lại cả mảng, không `push`.
- Composable tên `use...`, trả về object chứa các `ref`.

## UI: antdv-next

- Màn hình chỉ dùng `Base*` trong `src/components/base/`, đọc file `.vue` để biết props. Chưa có `Base*` cần dùng thì hỏi trước khi tạo mới. Prop khác của antdv-next truyền thẳng vào `Base*`, không khai báo lại.
- Chỉ file trong `components/base/`, `components/layouts/` và `App.vue` được import component từ antdv-next, giữ nguyên tên: `import { Tag } from 'antdv-next'` và `<Tag>`, không đặt tên kèm tiền tố `A`. `views/` và `components/common/` chỉ được `import type`, không dùng thẻ `button`, `input`, `select`, `textarea`, `table` (ESLint chặn cả hai).
- Trước khi dùng component hoặc prop chưa có trong code: tra `.claude/skills/antdv-next/references/components/<ten>/docs.md`, ví dụ ở thư mục `demo` bên cạnh. Không viết theo trí nhớ.
- Docs còn sót prop cũ. Docs khác `.d.ts` trong `node_modules/antdv-next` thì theo `.d.ts`, tránh prop có `@deprecated`.
- Form dùng VeeValidate + Yup, không dùng `rules` của AForm.
- Icon dùng `<BaseIcon name="..." />`. Thông báo dùng `useToast()`.
- Không chạy `antdv setup`, lệnh này tự ghi file vào dự án.

## Style: Tailwind theo BEM

- Template chỉ ghi tên class BEM: `block`, `block__element`, `block--modifier`. Tên block là tên component dạng kebab-case: `BaseToast` → `base-toast`, `ProductListView` → `product-list-view`.
- Style viết trong `<style scoped>` bằng `@apply` class Tailwind. Dòng đầu mỗi khối `<style>` phải là `@reference '@/assets/styles/main.css';`, thiếu dòng này Tailwind 4 báo không biết class.
- Màu, cỡ chữ, bo góc dùng class lấy từ `@theme` trong `main.css` (`bg-surface`, `text-primary-text`). Không viết mã màu, không dùng giá trị `[...]` khi theme đã có.
- Modifier gắn bằng `:class`, ví dụ `:class="{ 'base-toast--error': type === 'error' }"`. Không ghép tên class bằng chuỗi động.
- Ghi đè style của antdv-next: viết trong block của component bằng `:deep(.ant-...)`.
- ESLint (`vue/no-restricted-class`) chặn class Tailwind trong template. Chỉ viết CSS tay khi `@apply` không làm được: `v-bind()`, `@keyframes`, `!important` để ghi đè style inline của antdv-next. Class `ant-*` chỉ dùng khi phải khớp cấu trúc của antdv-next.
- CSS sinh từ `@apply` nằm ngoài `@layer`, nên thắng class Tailwind viết trong template và style của antdv-next. Không trộn hai cách cho cùng một phần tử.

## Cấu trúc

- Gọi API: view → composable → service → `useApi`. View và component không import service.
- Component, hằng số riêng của một tính năng đặt trong `src/views/app/<tính năng>/`. Tính năng thứ hai cần thì chuyển ra `components/common/` hoặc `constants/`.
- `components/base/` không gọi API, không đọc store.
- Import dùng `@/`, trừ file cùng thư mục.
