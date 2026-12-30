import { DATE_FORMAT } from '@/constants/app';
import dayjs from '@/utils/dayjs';

const currencyFormat = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' });

export const formatCurrency = (value: number) => currencyFormat.format(value);

export const formatDate = (value: string) => dayjs(value).format(DATE_FORMAT);
