import React, { useState } from "react";
import "./CurrencyExchange.css";

const CurrencyExchange = () => {
  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("Rupee");
  const [toCurrency, setToCurrency] = useState("Dollar");
  const [result, setResult] = useState("");

  // Mock exchange rates
  const exchangeRates = {
    Rupee: { Dollar: 0.012, Euro: 0.011, Rubbel: 1.12, Pounds: 0.0095, Rupee: 1 },
    Dollar: { Rupee: 83.5, Euro: 0.92, Rubbel: 93.5, Pounds: 0.79, Dollar: 1 },
    Euro: { Rupee: 90.8, Dollar: 1.09, Rubbel: 101.8, Pounds: 0.86, Euro: 1 },
    Rubbel: { Rupee: 0.89, Dollar: 0.011, Euro: 0.0098, Pounds: 0.0084, Rubbel: 1 },
    Pounds: { Rupee: 105.2, Dollar: 1.26, Euro: 1.16, Rubbel: 119.2, Pounds: 1 },
  };

  const currencyIcons = {
    Rupee: "₹",
    Dollar: "$",
    Euro: "€",
    Rubbel: "₽",
    Pounds: "£",
  };

  const handleConvert = () => {
    if (!amount || isNaN(amount)) {
      setResult("⚠️ Please enter a valid amount");
      return;
    }

    const rate = exchangeRates[fromCurrency][toCurrency];
    const convertedAmount = (parseFloat(amount) * rate).toFixed(2);
    setResult(
      `${currencyIcons[fromCurrency]}${amount} ${fromCurrency} = ${currencyIcons[toCurrency]}${convertedAmount} ${toCurrency}`
    );
  };

  const handleReset = () => {
    setAmount("");
    setFromCurrency("Rupee");
    setToCurrency("Dollar");
    setResult("");
  };

  return (
    <>
      <div className="currency-page">
        <h1 className="currency-heading">Welcome To Currency Converter</h1>

        <div className="currency-container">
          <div className="currency-card">
            <h2 className="currency-title">Currency Conversion Panel</h2>

            <div className="currency-section">
              <label>Enter your Amount</label>
              <div className="currency-input">
                <span className="currency-symbol">{currencyIcons[fromCurrency]}</span>
                <input
                  type="text"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount"
                />
              </div>
            </div>

            <div className="currency-selection">
              <div className="currency-dropdown">
                <label>From</label>
                <select
                  value={fromCurrency}
                  onChange={(e) => setFromCurrency(e.target.value)}
                >
                  <option value="Rupee">Rupee</option>
                  <option value="Dollar">Dollar</option>
                  <option value="Euro">Euro</option>
                  <option value="Rubbel">Rubel</option>
                  <option value="Pounds">Pounds</option>
                </select>
              </div>

              <div className="arrow">→</div>

              <div className="currency-dropdown">
                <label>To</label>
                <select
                  value={toCurrency}
                  onChange={(e) => setToCurrency(e.target.value)}
                >
                  <option value="Rupee">Rupee</option>
                  <option value="Dollar">Dollar</option>
                  <option value="Euro">Euro</option>
                  <option value="Rubbel">Rubel</option>
                  <option value="Pounds">Pounds</option>
                </select>
              </div>
            </div>

            <div className="result-section">
              <h3 className="result-text">{result}</h3>
            </div>

            <div className="button-section">
              <button className="btn convert-btn" onClick={handleConvert}>
                Convert
              </button>
              <button className="btn reset-btn" onClick={handleReset}>
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      <footer className="footer">
        © Economix.com || ALL Rights Reserved
      </footer>
    </>
  );
};

export default CurrencyExchange;
