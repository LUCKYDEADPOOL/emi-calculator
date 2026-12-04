
import { StrictMode } from "react";
import { createRoot, type Root } from "react-dom/client";
import {
  EmiCalculator,
  type EmiCalculatorProps,
} from "./components/EmiCalculator";
import type { TenureUnit } from "./types/emi";

import tokensCss from "./styles/tokens.css?inline";
import calculatorCss from "./components/EmiCalculator.css?inline";

const TAG_NAME = "cs-emi-calculator";

class CsEmiCalculatorElement extends HTMLElement {
  private root: Root | null = null;
  private mountPoint: HTMLDivElement | null = null;

  static get observedAttributes(): string[] {
    return [
      "default-principal",
      "default-rate",
      "default-tenure",
      "default-tenure-unit",
    ];
  }

  connectedCallback(): void {
    if (!this.shadowRoot) {
      const shadow = this.attachShadow({ mode: "open" });

      const styleEl = document.createElement("style");
      styleEl.textContent = `${tokensCss}\n${calculatorCss}`;

      shadow.appendChild(styleEl);

      this.mountPoint = document.createElement("div");
      shadow.appendChild(this.mountPoint);
    } else if (!this.mountPoint) {
      this.mountPoint = this.shadowRoot.querySelector("div");
    }

    if (this.mountPoint && !this.root) {
      this.root = createRoot(this.mountPoint);
    }

    this.render();
  }

  attributeChangedCallback(): void {
    this.render();
  }

  disconnectedCallback(): void {
    if (this.root) {
      this.root.unmount();
      this.root = null;
    }
  }

  private getProps(): EmiCalculatorProps {
    const props: EmiCalculatorProps = {};

    // Default Principal
    const principal = Number(this.getAttribute("default-principal"));

    if (
      this.hasAttribute("default-principal") &&
      Number.isFinite(principal) &&
      principal > 0
    ) {
      props.defaultPrincipal = principal;
    }

    // Default Interest Rate (0% is valid)
    const rate = Number(this.getAttribute("default-rate"));

    if (
      this.hasAttribute("default-rate") &&
      Number.isFinite(rate) &&
      rate >= 0
    ) {
      props.defaultRate = rate;
    }

    // Default Tenure
    const tenure = Number(this.getAttribute("default-tenure"));

    if (
      this.hasAttribute("default-tenure") &&
      Number.isFinite(tenure) &&
      tenure > 0
    ) {
      props.defaultTenure = tenure;
    }

    // Default Tenure Unit
    const unit = this.getAttribute("default-tenure-unit");

    if (unit === "years" || unit === "months") {
      props.defaultTenureUnit = unit as TenureUnit;
    }

    return props;
  }

  private render(): void {
    if (!this.root) return;

    const props = this.getProps();

    this.root.render(
      <StrictMode>
        <EmiCalculator
          key={JSON.stringify(props)}
          {...props}
        />
      </StrictMode>
    );
  }
}

if (!customElements.get(TAG_NAME)) {
  customElements.define(TAG_NAME, CsEmiCalculatorElement);
}
