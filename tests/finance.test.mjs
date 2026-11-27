import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateEmi,
  calculateMaxEligibleLoan,
  formatINR,
} from "../src/utils/finance.js";

test("matches reference personal-loan estimator", () => {
  assert.equal(calculateEmi(500000, 10.5, 36), 16251);
});

test("matches reference main EMI calculator", () => {
  assert.equal(calculateEmi(1500000, 8.5, 120), 18598);
});

test("handles zero interest and invalid EMI inputs", () => {
  assert.equal(calculateEmi(120000, 0, 12), 10000);
  assert.equal(calculateEmi(1000, 8, 0), 0);
  assert.equal(calculateEmi(-1000, 8, 12), 0);
  assert.equal(calculateEmi(NaN, 8, 12), 0);
});

test("calculates FOIR 50% loan eligibility accurately", () => {
  const { maxAllowableEmi, maxLoanAmount } = calculateMaxEligibleLoan(
    50000,
    10000,
    10.5,
    5,
  );
  assert.equal(maxAllowableEmi, 15000);
  assert.equal(maxLoanAmount, 697872);
  assert.equal(calculateEmi(maxLoanAmount, 10.5, 60), 15000);

  assert.deepEqual(calculateMaxEligibleLoan(20000, 12000, 10.5, 5), {
    maxAllowableEmi: 0,
    maxLoanAmount: 0,
  });
});

test("formats INR amounts without decimals", () => {
  assert.equal(formatINR(1500000), "₹15,00,000");
});
