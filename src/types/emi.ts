export type TenureUnit = "years" | "months";

/** Raw form values stored as strings so users can freely type/clear inputs */
export interface EmiFormInput {
  principal: string;
  annualRate: string;
  tenure: string;
  tenureUnit: TenureUnit;
}

/** Validated numeric values ready for calculation */
export interface ValidatedEmiInput {
  principal: number;
  annualRate: number;
  tenureMonths: number;
}

/** Strict field-level error map (compatible with exactOptionalPropertyTypes) */
export interface EmiValidationErrors {
  principal?: string;
  annualRate?: string;
  tenure?: string;
}

export interface EmiResult {
  monthlyEmi: number;
  totalInterest: number;
  totalPayable: number;
  principalPercent: number;
  interestPercent: number;
}

export const EMI_LIMITS = {
  MIN_PRINCIPAL: 10_000,
  MAX_PRINCIPAL: 100_000_000, // ₹10 Crore
  MIN_RATE: 0.1,
  MAX_RATE: 40,
  MIN_TENURE_MONTHS: 1,
  MAX_TENURE_MONTHS: 360, // 30 Years
} as const;