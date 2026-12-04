# Credit Samadhaan – EMI Calculator

A responsive Loan EMI Calculator built with React, TypeScript, and Vite, designed around Credit Samadhaan's visual identity.

The project is implemented as both a React application and an embeddable Web Component, allowing it to be used independently of the original application.

## Features

- **Loan Amount:** Enter the principal amount in INR.
- **Interest Rate:** Configure the annual interest rate.
- **Loan Tenure:** Choose from preset repayment terms or enter a custom tenure.
- **Instant EMI Calculation:** Calculate monthly instalments using the standard reducing-balance formula.
- **Repayment Breakdown:** View principal, total interest, and total repayment.
- **Input Validation:** Field-level validation with contextual error messages.
- **Responsive Layout:** Adapts to different screen sizes.
- **Reusable Design Tokens:** Centralized CSS variables for consistent styling.
- **Embeddable Web Component:** Available as a custom HTML element using Shadow DOM for style isolation.

## Tech Stack

- React 19
- TypeScript
- Vite
- CSS3

## Calculation Formula

The calculator uses the standard EMI formula:

\[
EMI = \frac{P \times r \times (1+r)^n}{(1+r)^n-1}
\]

Where:

- `P` = Principal loan amount
- `r` = Monthly interest rate (annual rate / 12 / 100)
- `n` = Total number of monthly instalments

The calculator also derives:

- **Total Interest:** Total repayment minus principal.
- **Total Repayment:** Monthly EMI multiplied by the number of instalments.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
git clone https://github.com/LUCKYDEADPOOL/emi-calculator.git
cd emi-calculator
npm install
```

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

The build generates the embeddable Web Component in the `dist/` directory.

## Using the Web Component

The component is registered as:

`cs-emi-calculator`

After loading the generated JavaScript bundle, it can be embedded directly into an HTML page:

```html
<script src="/path/to/emi-calculator.js"></script>

<cs-emi-calculator
  default-principal="500000"
  default-rate="10.5"
  default-tenure="36"
  default-tenure-unit="months"
></cs-emi-calculator>
```

### Supported Attributes

| Attribute | Description |
|---|---|
| `default-principal` | Initial loan amount |
| `default-rate` | Initial annual interest rate |
| `default-tenure` | Initial loan duration |
| `default-tenure-unit` | `months` or `years` |

The component uses Shadow DOM to isolate its styling from the host application.

## Project Structure

```text
src/
├── components/
│   ├── EmiCalculator.tsx
│   └── EmiCalculator.css
├── styles/
│   └── tokens.css
├── types/
│   └── emi.ts
├── utils/
│   └── emiCalculator.ts
├── App.tsx
├── main.tsx
└── web-component.tsx
```

## Design Approach

The interface was developed with Credit Samadhaan's existing visual identity in mind.

Chrome DevTools was used to inspect the website's styling. These observations were then organized into a centralized CSS token system to maintain consistent colors, typography, surfaces, and other design properties.

## Author

Developed as a sample task for Credit Samadhaan.

**Repository:** https://github.com/LUCKYDEADPOOL/emi-calculator
