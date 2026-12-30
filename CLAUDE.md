# Base portal

Vue 3.5 + TypeScript + Vite, antdv-next 1.9.0, Tailwind 4, Pinia, VeeValidate + Yup.
Quyết định và mục còn chờ chốt: `docs/brainstorming/base-portal-task.md`. Đọc trước khi thêm thư viện hoặc đổi cấu trúc.
Một số file nhắc dưới đây chưa được tạo, xem mục "Làm tiếp từ đâu" trong file trên.

## Làm việc

- Trả lời bằng tiếng Việt, giữ nguyên thuật ngữ chuyên môn thông dụng.
- Làm đúng phạm vi được giao. Không chắc thì nói không chắc, không bịa API, prop, số liệu.
- Màn mới: liệt kê component, trường dữ liệu, luật validate cho người dùng duyệt rồi mới viết code.
- Viết xong chạy `npm run type-check` và `npm run lint`, báo kết quả thật. Không ép `any`, không tắt `strictTemplates`.

## Vue

- Luôn dùng `<script setup lang="ts">`. Không tách biến từ `defineProps`.
- Danh sách lấy từ API dùng `shallowRef`, gán lại cả mảng, không `push`.
- Composable tên `use...`, trả về object chứa các `ref`.

## UI: antdv-next

- Màn hình chỉ dùng `Base*` trong `src/components/base/`, đọc file `.vue` để biết props. Chưa có `Base*` cần dùng thì hỏi trước khi tạo mới. Prop khác của antdv-next truyền thẳng vào `Base*`, không khai báo lại.
- Chỉ file trong `components/base/`, `components/layouts/` và `App.vue` được import component từ antdv-next, viết `import { Tag as ATag } from 'antdv-next'` và `<ATag>`. Nơi khác chỉ được `import type`.
- Trước khi dùng component hoặc prop chưa có trong code: tra `.claude/skills/antdv-next/references/components/<ten>/docs.md`, ví dụ ở thư mục `demo` bên cạnh. Không viết theo trí nhớ.
- Docs còn sót prop cũ. Docs khác `.d.ts` trong `node_modules/antdv-next` thì theo `.d.ts`, tránh prop có `@deprecated`.
- Form dùng VeeValidate + Yup, không dùng `rules` của AForm.
- Icon dùng `<BaseIcon name="..." />`. Thông báo dùng `useToast()`.
- Không chạy `antdv setup`, lệnh này tự ghi file vào dự án.

## Cấu trúc

- Gọi API: view → composable → service → `useApi`. View và component không import service.
- Component, hằng số riêng của một tính năng đặt trong `src/views/app/<tính năng>/`. Tính năng thứ hai cần thì chuyển ra `components/common/` hoặc `constants/`.
- `components/base/` không gọi API, không đọc store.
- Import dùng `@/`, trừ file cùng thư mục.
