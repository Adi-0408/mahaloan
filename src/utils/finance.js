/**
 * Standard reducing-balance monthly EMI rounded to whole rupees.
 */
export function calculateEmi(principal, annualRate, months) {
  principal = Number(principal);
  annualRate = Number(annualRate);
  months = Number(months);
  if (
    ![principal, annualRate, months].every(Number.isFinite) ||
    principal <= 0 ||
    annualRate < 0 ||
    months <= 0
  ) {
    return 0;
  }
  if (annualRate === 0) return Math.round(principal / months);
  const monthlyRate = annualRate / 1200;
  return Math.round(
    (principal * monthlyRate) / (1 - (1 + monthlyRate) ** -months),
  );
}

/**
 * Estimates maximum eligible loan principal under a 50% FOIR cap.
 */
export function calculateMaxEligibleLoan(
  monthlyIncome,
  existingEmis,
  annualRate,
  tenureYears,
) {
  const income = Number(monthlyIncome);
  const obligations = Number(existingEmis);
  const rate = Number(annualRate);
  const years = Number(tenureYears);
  if (
    ![income, obligations, rate, years].every(Number.isFinite) ||
    income <= 0 ||
    obligations < 0 ||
    rate < 0 ||
    years <= 0
  ) {
    return { maxAllowableEmi: 0, maxLoanAmount: 0 };
  }

  const maxAllowableEmi = Math.max(0, income * 0.5 - obligations);
  const months = years * 12;
  if (maxAllowableEmi <= 0) {
    return { maxAllowableEmi, maxLoanAmount: 0 };
  }
  if (rate === 0) {
    return { maxAllowableEmi, maxLoanAmount: Math.round(maxAllowableEmi * months) };
  }

  const monthlyRate = rate / 12 / 100;
  const factor = (1 + monthlyRate) ** months;
  const maxLoanAmount = Math.round(
    (maxAllowableEmi * (factor - 1)) / (monthlyRate * factor),
  );
  return { maxAllowableEmi, maxLoanAmount };
}

/**
 * Formats a numeric rupee amount using the Indian numbering locale.
 */
export function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);
}
