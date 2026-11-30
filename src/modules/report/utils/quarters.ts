import dayjs, { type Dayjs } from 'dayjs';
import type { Quarter } from '../types';
import { API_DATE_FORMAT } from './dateFormat';

const toQuarter = (date: Dayjs): Quarter => {
  const quarterIndex = Math.floor(date.month() / 3);
  const quarterStart = date.month(quarterIndex * 3).date(1);
  const quarterEnd = quarterStart.add(3, 'month').subtract(1, 'day');
  const number = quarterIndex + 1;
  const year = quarterStart.year();

  return {
    key: `${year}-Q${number}`,
    label: `${number} кв. ${year}`,
    startDate: quarterStart.startOf('year').format(API_DATE_FORMAT),
    endDate: quarterEnd.format(API_DATE_FORMAT),
  };
};

export const getPreviousQuarters = (count: number, now: Dayjs = dayjs()): Quarter[] =>
  Array.from({ length: count }, (_, i) =>
    toQuarter(now.startOf('month').subtract((i + 1) * 3, 'month')),
  );
