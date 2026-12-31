export type ModalDemoKey = 'confirm' | 'delete' | 'reason' | 'form';

export const MODAL_DEMOS: { key: ModalDemoKey; title: string; description: string }[] = [
  {
    key: 'confirm',
    title: 'Xác nhận',
    description: 'Hỏi lại trước một thao tác cần chắc chắn, ví dụ duyệt hoặc gửi đi.',
  },
  {
    key: 'delete',
    title: 'Xóa',
    description: 'Xác nhận xóa, nút Xóa chờ thao tác xong mới đóng hộp thoại.',
  },
  {
    key: 'reason',
    title: 'Nhập lý do',
    description: 'Bắt buộc ghi lý do khi từ chối, hủy hoặc khóa.',
  },
  {
    key: 'form',
    title: 'Form trong hộp thoại',
    description: 'Thêm hoặc sửa nhanh vài trường mà không cần chuyển trang.',
  },
];

export type Member = { name: string; email: string; role: string };

export const MEMBER_ROLE_OPTIONS = [
  { label: 'Quản trị', value: 'admin' },
  { label: 'Nhân viên', value: 'staff' },
  { label: 'Cộng tác viên', value: 'collaborator' },
];
