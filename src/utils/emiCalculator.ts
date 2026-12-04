import {
  EMI_LIMITS,
  type EmiFormInput,
  type EmiResult,
  type EmiValidationErrors,
  type ValidatedEmiInput,
} from "../types/emi";

export interface ValidationOutcome {
  isValid: boolean;
  errors: EmiValidationErrors;
  data: ValidatedEmiInput | null;
}

export function validateEmiInput(input: EmiFormInput): ValidationOutcome {
  const errors: EmiValidationErrors = {};

  const principal = Number(input.principal);
  const annualRate = Number(input.annualRate);
  const rawTenure = Number(input.tenure);

  // 1. Validate Principal
  if (input.principal.trim() === "" || !Number.isFinite(principal)) {
    errors.principal = "Enter a valid loan amount.";
  } else if (principal < EMI_LIMITS.MIN_PRINCIPAL) {
    errors.principal = `Minimum loan amount is ${formatINR(EMI_LIMITS.MIN_PRINCIPAL)}.`;
  } else if (principal > EMI_LIMITS.MAX_PRINCIPAL) {
    errors.principal = `Maximum loan amount is ${formatINR(EMI_LIMITS.MAX_PRINCIPAL)}.`;
  }

  // 2. Validate Interest Rate
  if (input.annualRate.trim() === "" || !Number.isFinite(annualRate)) {
    errors.annualRate = "Enter a valid interest rate.";
  } else if (annualRate < EMI_LIMITS.MIN_RATE) {
    errors.annualRate = `Interest rate must be at least ${EMI_LIMITS.MIN_RATE}%.`;
  } else if (annualRate > EMI_LIMITS.MAX_RATE) {
    errors.annualRate = `Interest rate cannot exceed ${EMI_LIMITS.MAX_RATE}%.`;
  }

  // 3. Validate Tenure
 // 3. Validate Tenure
const tenureMonths = input.tenureUnit === "years" ? rawTenure * 12 : rawTenure;

if (input.tenure.trim() === "" || !Number.isFinite(rawTenure) || rawTenure <= 0) {
  errors.tenure = "Enter a valid loan tenure.";
} 

else if (!Number.isInteger(tenureMonths)) {
  errors.tenure = "Loan tenure must resolve to a whole number of months.";
}

else if (tenureMonths < EMI_LIMITS.MIN_TENURE_MONTHS) {
  errors.tenure = `Minimum tenure is ${EMI_LIMITS.MIN_TENURE_MONTHS} month.`;
}

else if (tenureMonths > EMI_LIMITS.MAX_TENURE_MONTHS) {
  const maxLabel = input.tenureUnit === "years" ? "30 years" : "360 months";
  errors.tenure = `Maximum tenure is ${maxLabel}.`;
}

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, data: null };
  }

  return {
    isValid: true,
    errors: {},
    data: { principal, annualRate, tenureMonths },
  };
}

export function calculateEmi({
  principal,
  annualRate,
  tenureMonths,
}: ValidatedEmiInput): EmiResult {
  const monthlyRate = annualRate / 12 / 100;

  let monthlyEmi: number;
  if (monthlyRate === 0) {
    monthlyEmi = principal / tenureMonths;
  } else {
    const factor = Math.pow(1 + monthlyRate, tenureMonths);
    monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
  }

  const totalPayable = monthlyEmi * tenureMonths;
  const totalInterest = totalPayable - principal;

  const principalPercent = totalPayable > 0 ? (principal / totalPayable) * 100 : 0;
  const interestPercent = totalPayable > 0 ? (totalInterest / totalPayable) * 100 : 0;

  return {
    monthlyEmi: Math.round(monthlyEmi),
    totalInterest: Math.round(totalInterest),
    totalPayable: Math.round(totalPayable),
    principalPercent: Number(principalPercent.toFixed(1)),
    interestPercent: Number(interestPercent.toFixed(1)),
  };
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}