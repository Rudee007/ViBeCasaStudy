import { BrowserRouter, Routes, Route } from "react-router-dom";
import BudgetTracker from "./components/BudgetTracker";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <BudgetTracker
              baseCurrency="USD"
              rates={{
                USD: 1,
                EUR: 1.1,
                GBP: 1.25,
              }}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
