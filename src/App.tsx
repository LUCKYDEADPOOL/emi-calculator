import "./styles/tokens.css";
import { EmiCalculator } from "./components/EmiCalculator";

export function App() {
  return (
    <main style={{ padding: "32px 16px", background: "#f8fafc", minHeight: "100vh" }}>
      <EmiCalculator />
    </main>
  );
}

export default App;