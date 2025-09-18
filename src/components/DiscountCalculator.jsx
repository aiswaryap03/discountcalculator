import React, { useState } from 'react';

export default function DiscountCalculator() {
  const [price, setPrice] = useState('');         // original price (string for controlled input)
  const [percent, setPercent] = useState('');     // discount percent (string)
  const [discount, setDiscount] = useState(0);    // computed discount amount (number)
  const [finalPrice, setFinalPrice] = useState(0); // computed final price (number)
  const [error, setError] = useState('');         // validation message

  // Format currency (change locale/currency if you want)
  const formatCurrency = (num) => {
    const n = Number(num) || 0;
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(n);
  };

  // Compute discount: called on form submit or Calculate button
  const calculateDiscount = (e) => {
    if (e) e.preventDefault();
    // parse floats carefully
    const p = parseFloat(price);
    const pct = parseFloat(percent);

    // Validation
    if (isNaN(p) || p < 0) {
      setError('Please enter a valid original price (>= 0).');
      setDiscount(0);
      setFinalPrice(0);
      return;
    }
    if (isNaN(pct) || pct < 0 || pct > 100) {
      setError('Please enter discount percentage between 0 and 100.');
      setDiscount(0);
      setFinalPrice(0);
      return;
    }

    const discAmount = (p * pct) / 100;             // discount amount calculation
    const finalP = p - discAmount;                  // final price after discount

    // safe rounding to 2 decimals
    const roundedDisc = Math.round((discAmount + Number.EPSILON) * 100) / 100;
    const roundedFinal = Math.round((finalP + Number.EPSILON) * 100) / 100;

    setDiscount(roundedDisc);
    setFinalPrice(roundedFinal);
    setError('');
  };

  const resetForm = () => {
    setPrice('');
    setPercent('');
    setDiscount(0);
    setFinalPrice(0);
    setError('');
  };

  return (
    <section className="card" aria-labelledby="calc-heading">
      <h2 id="calc-heading">Discount Calculator</h2>

      <form onSubmit={calculateDiscount} aria-describedby="form-help">
        

        <div className="form-row">
          <div className="field">
            <label htmlFor="price">Original Price</label>
            <input
              id="price"
              type="number"
              
              step="0.01"
              
              placeholder=""
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="percent">Discount %</label>
            <input
              id="percent"
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0"
              max="100"
              placeholder=""
              value={percent}
              onChange={(e) => setPercent(e.target.value)}
            />
          </div>
        </div>

        {error && <div role="alert" style={{ color: 'crimson', marginBottom: 8 }}>{error}</div>}

        <div className="controls">
          <button type="submit" className="primary">Calculate</button>
      
        </div>
      </form>

      <div className="results" aria-live="polite">
    

        <div className="result-card">
          <div style={{ fontSize: 12, color: '#6b7280' }}>Final Price</div>
          <div style={{ fontWeight: 700, fontSize: 18 }}>{formatCurrency(finalPrice)}</div>
        </div>
      </div>
    </section>
  );
}
