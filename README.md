# EMI Calculator

A modern, responsive Loan EMI Calculator built using React, TypeScript, and Vite, with a user interface designed to align with the visual identity of Credit Samadhaan.

## Overview

This project provides a simple way to calculate monthly loan repayments based on the loan amount, annual interest rate, and repayment tenure.

It calculates the Equated Monthly Instalment (EMI), total interest payable, and total repayment amount.

## Features

- **Loan Amount:** Enter the principal loan amount.
- **Interest Rate:** Specify the annual rate of interest.
- **Loan Tenure:** Set the repayment duration.
- **Instant Calculations:** Calculate the monthly EMI based on the provided inputs.
- **Total Interest:** View the total interest payable over the loan period.
- **Total Payment:** View the overall repayment amount, including principal and interest.
- **Input Validation:** Validate user inputs to prevent invalid calculations.
- **Responsive UI:** Designed to provide a consistent experience across different screen sizes.
- **Themed Interface:** Uses a centralized CSS token system inspired by Credit Samadhaan's website styling.

## Technology Stack

- React
- TypeScript
- Vite
- CSS3

## EMI Calculation

The calculator uses the standard reducing-balance EMI formula:

\[
EMI = \frac{P \times r \times (1+r)^n}{(1+r)^n-1}
\]

Where:

- `P` = Principal loan amount
- `r` = Monthly interest rate (annual rate / 12 / 100)
- `n` = Total number of monthly instalments

Total Interest:

`Total Interest = (EMI × n) - P`

Total Payment:

`Total Payment = EMI × n`

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/LUCKYDEADPOOL/emi-calculator.git
```

Navigate to the project directory:

```bash
cd emi-calculator
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

### Production Build

To generate a production build:

```bash
npm run build
```

## Project Structure

```text
emi-calculator/
├── public/
├── src/
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

## Design Approach

The interface follows a consistent visual theme inspired by Credit Samadhaan. A centralized CSS token system is used to maintain reusable design values and ensure consistency across the interface.

## Author

Developed as a sample task for Credit Samadhaan.

GitHub Repository: https://github.com/LUCKYDEADPOOL/emi-calculator
