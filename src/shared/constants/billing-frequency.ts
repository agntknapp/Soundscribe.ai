export interface IBillingFrequency {
  value: 'month' | 'year';
  label: string;
  priceSuffix: string;
}

export const BillingFrequency: IBillingFrequency[] = [
  { value: 'year', label: 'Annual', priceSuffix: 'per user/month' },
  { value: 'month', label: 'Monthly', priceSuffix: 'per user/month' },
];
