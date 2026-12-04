import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import type { EmiFormInput, TenureUnit } from "../types/emi";
import {
  calculateEmi,
  formatINR,
  validateEmiInput,
} from "../utils/emiCalculator";
import "./EmiCalculator.css";

const PRESET_TERMS_MONTHS = [12, 24, 36, 48, 60] as const;

export interface EmiCalculatorProps {
  defaultPrincipal?: number;
  defaultRate?: number;
  defaultTenure?: number;
  defaultTenureUnit?: TenureUnit;
}

export function EmiCalculator({
  defaultPrincipal = 500_000,
  defaultRate = 10.5,
  defaultTenure = 36,
  defaultTenureUnit = "months",
}: EmiCalculatorProps) {
  const initialMonths =
    defaultTenureUnit === "years" ? defaultTenure * 12 : defaultTenure;

  const [form, setForm] = useState<EmiFormInput>({
    principal: String(defaultPrincipal),
    annualRate: String(defaultRate),
    tenure: String(initialMonths),
    tenureUnit: "months",
  });

  const validation = useMemo(() => validateEmiInput(form), [form]);

  const result = useMemo(() => {
    if (!validation.isValid || validation.data === null) {
      return null;
    }
    return calculateEmi(validation.data);
  }, [validation]);

  const handleFieldChange =
    (field: "principal" | "annualRate" | "tenure") =>
    (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handlePresetTerm = (months: number) => {
    setForm((prev) => ({
      ...prev,
      tenure: String(months),
      tenureUnit: "months",
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  const activeTenureNum = Number(form.tenure);

  return (
    <section className="cs-calc" aria-label="Loan EMI Calculator">
      {/* Left Panel: Form */}
      <form className="cs-calc__form" onSubmit={handleSubmit} noValidate>
        <div>
          <h2 className="cs-calc__heading">Make room for what&apos;s next.</h2>
          <p className="cs-calc__sub">
            Start with a few details to estimate your monthly payment.
          </p>
        </div>

        {/* Loan Amount */}
        <div className="cs-field">
          <label htmlFor="cs-principal" className="cs-field__label">
            Loan amount
          </label>
          <div
            className={`cs-input-box ${
              validation.errors.principal ? "cs-input-box--error" : ""
            }`}
          >
            <span className="cs-input-box__prefix">₹</span>
            <input
              id="cs-principal"
              type="number"
              inputMode="numeric"
              className="cs-input-box__input"
              value={form.principal}
              onChange={handleFieldChange("principal")}
              aria-invalid={Boolean(validation.errors.principal)}
              aria-describedby={
                validation.errors.principal ? "cs-principal-err" : undefined
              }
            />
            <span className="cs-input-box__suffix">INR</span>
          </div>
          {validation.errors.principal && (
            <p id="cs-principal-err" className="cs-field__error" role="alert">
              {validation.errors.principal}
            </p>
          )}
        </div>

        {/* Annual Interest Rate */}
        <div className="cs-field">
          <label htmlFor="cs-rate" className="cs-field__label">
            Annual interest rate
          </label>
          <div className="cs-rate-row">
            <div
              className={`cs-input-box ${
                validation.errors.annualRate ? "cs-input-box--error" : ""
              }`}
            >
              <input
                id="cs-rate"
                type="number"
                inputMode="decimal"
                step="0.1"
                className="cs-input-box__input"
                value={form.annualRate}
                onChange={handleFieldChange("annualRate")}
                aria-invalid={Boolean(validation.errors.annualRate)}
                aria-describedby={
                  validation.errors.annualRate ? "cs-rate-err" : undefined
                }
              />
              <span className="cs-input-box__suffix">%</span>
            </div>
            <div>
              <p className="cs-rate-hint__title">Fixed rate</p>
              <p className="cs-rate-hint__text">
                Try different rates to compare costs.
              </p>
            </div>
          </div>
          {validation.errors.annualRate && (
            <p id="cs-rate-err" className="cs-field__error" role="alert">
              {validation.errors.annualRate}
            </p>
          )}
        </div>

        {/* Loan Term */}
        <div className="cs-field">
          <label htmlFor="cs-tenure" className="cs-field__label">
            Loan term
          </label>
          <div className="cs-term-pills" role="group" aria-label="Preset loan terms">
            {PRESET_TERMS_MONTHS.map((months) => (
              <button
                key={months}
                type="button"
                className={`cs-term-pill ${
                  activeTenureNum === months ? "cs-term-pill--active" : ""
                }`}
                onClick={() => handlePresetTerm(months)}
              >
                {months} mo
              </button>
            ))}
          </div>
          <div className="cs-custom-term">
            <span className="cs-custom-term__label">Or custom term:</span>
            <div
              className={`cs-input-box ${
                validation.errors.tenure ? "cs-input-box--error" : ""
              }`}
            >
              <input
                id="cs-tenure"
                type="number"
                inputMode="numeric"
                className="cs-input-box__input"
                value={form.tenure}
                onChange={handleFieldChange("tenure")}
                aria-invalid={Boolean(validation.errors.tenure)}
                aria-describedby={
                  validation.errors.tenure ? "cs-tenure-err" : undefined
                }
              />
              <span className="cs-input-box__suffix">mo</span>
            </div>
          </div>
          {validation.errors.tenure && (
            <p id="cs-tenure-err" className="cs-field__error" role="alert">
              {validation.errors.tenure}
            </p>
          )}
        </div>

        <button type="submit" className="cs-btn-primary">
          Calculate payment
        </button>
      </form>

      {/* Right Panel: Dark Navy Summary */}
      <aside className="cs-summary" aria-live="polite">
        <div>
          <div className="cs-summary__top">
            <span className="cs-summary__eyebrow">Your estimated payment</span>
            <span className="cs-summary__badge">Illustrative</span>
          </div>

          <div className="cs-summary__hero">
            <span className="cs-summary__amount">
              {result ? formatINR(result.monthlyEmi) : "—"}
            </span>
            <span className="cs-summary__per">/ month</span>
            <p className="cs-summary__payments">
              {validation.data
                ? `${validation.data.tenureMonths} monthly payments`
                : "Enter valid details to calculate"}
            </p>
          </div>

          <div className="cs-bar" aria-hidden="true">
            <div
              className="cs-bar__principal"
              style={{ width: `${result ? result.principalPercent : 0}%` }}
            />
            <div
              className="cs-bar__interest"
              style={{ width: `${result ? result.interestPercent : 0}%` }}
            />
          </div>

          <div className="cs-summary__rows">
            <div className="cs-summary__row">
              <span className="cs-summary__row-label">Principal</span>
              <span className="cs-summary__row-value">
                {validation.data ? formatINR(validation.data.principal) : "—"}
              </span>
            </div>
            <div className="cs-summary__row">
              <span className="cs-summary__row-label">Total interest</span>
              <span className="cs-summary__row-value">
                {result ? formatINR(result.totalInterest) : "—"}
              </span>
            </div>
            <div className="cs-summary__row cs-summary__row--total">
              <span className="cs-summary__row-label">Total repayment</span>
              <span className="cs-summary__row-value">
                {result ? formatINR(result.totalPayable) : "—"}
              </span>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div className="cs-callout">
            <p className="cs-callout__title">A shorter term. Less interest.</p>
            <p className="cs-callout__text">
              Try a shorter loan term to see how your total cost changes.
            </p>
          </div>
          <p className="cs-disclaimer">
            Estimate only. Not a loan offer. Fees are not included.
          </p>
        </div>
      </aside>
    </section>
  );
}