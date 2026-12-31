import type { Dayjs } from '@/utils/dayjs';

export type StatUnit = 'currency' | 'number' | 'percent';

export interface DashboardStat {
  key: string;
  title: string;
  value: number;
  change: number;
  unit: StatUnit;
  lowerIsBetter?: boolean;
}

export type OrderStatus = 'pending' | 'shipping' | 'completed' | 'cancelled';

export interface RecentOrder {
  code: string;
  customer: string;
  createdAt: string;
  total: number;
  status: OrderStatus;
}

const categoryShares = [
  { category: 'Điện thoại', share: 0.38 },
  { category: 'Laptop', share: 0.27 },
  { category: 'Phụ kiện', share: 0.18 },
  { category: 'Đồng hồ', share: 0.1 },
  { category: 'Khác', share: 0.07 },
];

const sampleOrders: Omit<RecentOrder, 'createdAt'>[] = [
  { code: 'DH10245', customer: 'Nguyễn Văn An', total: 12_990_000, status: 'pending' },
  { code: 'DH10244', customer: 'Trần Thị Bình', total: 3_450_000, status: 'shipping' },
  { code: 'DH10243', customer: 'Lê Hoàng Cường', total: 28_500_000, status: 'completed' },
  { code: 'DH10242', customer: 'Phạm Minh Dung', total: 990_000, status: 'cancelled' },
  { code: 'DH10241', customer: 'Võ Thu Hà', total: 7_200_000, status: 'completed' },
];

const getDailyRevenue = (date: Dayjs) => 40_000_000 + ((date.date() * 37) % 11) * 3_500_000;

export const getDashboardMock = (from: Dayjs, to: Dayjs) => {
  const days = to.diff(from, 'day') + 1;
  const revenueByDay = Array.from({ length: days }, (_, index) => {
    const date = from.add(index, 'day');
    return { date: date.format('DD/MM'), value: getDailyRevenue(date) };
  });
  const revenue = revenueByDay.reduce((sum, { value }) => sum + value, 0);
  const orders = Math.round(revenue / 450_000);

  const stats: DashboardStat[] = [
    { key: 'revenue', title: 'Doanh thu', value: revenue, change: 12.5, unit: 'currency' },
    { key: 'orders', title: 'Đơn hàng', value: orders, change: 8.2, unit: 'number' },
    {
      key: 'customers',
      title: 'Khách hàng mới',
      value: Math.round(orders * 0.3),
      change: -3.1,
      unit: 'number',
    },
    {
      key: 'returnRate',
      title: 'Tỷ lệ hoàn đơn',
      value: 2 + (days % 5) / 10,
      change: -0.4,
      unit: 'percent',
      lowerIsBetter: true,
    },
  ];

  const revenueByCategory = categoryShares.map(({ category, share }) => ({
    category,
    value: Math.round(revenue * share),
  }));

  const recentOrders: RecentOrder[] = sampleOrders.map((order, index) => ({
    ...order,
    createdAt: to.subtract(index, 'day').format('YYYY-MM-DD'),
  }));

  return { stats, revenueByDay, revenueByCategory, recentOrders };
};
