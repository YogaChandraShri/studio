export const MIN_AMOUNT = 5000;
export const MAX_AMOUNT = 2000000;
export const AMOUNT_STEP = 1000;

export const MIN_TENURE = 6;
export const MAX_TENURE = 120; // 10 years
export const TENURE_STEP = 1;

export const INITIAL_AMOUNT = 100000;
export const INITIAL_TENURE = 24;

export type PaymentFrequency = 'On Maturity' | 'Monthly' | 'Quarterly';
export const INITIAL_FREQUENCY: PaymentFrequency = 'On Maturity';

export const INTEREST_RATES: { [key: number]: number } = {
  6: 6.80,   // Up to 6 months
  12: 7.10,  // 7 to 12 months
  24: 7.25,  // 13 to 24 months
  36: 7.00,  // 25 to 36 months
  60: 7.00,  // 37 to 60 months
  120: 7.75, // 61 to 120 months
};

export const getInterestRate = (tenure: number): number => {
  if (tenure <= 6) return INTEREST_RATES[6];
  if (tenure <= 12) return INTEREST_RATES[12];
  if (tenure <= 24) return INTEREST_RATES[24];
  if (tenure <= 36) return INTEREST_RATES[36];
  if (tenure <= 60) return INTEREST_RATES[60];
  return INTEREST_RATES[120];
};
