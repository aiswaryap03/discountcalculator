import React from 'react';
import DiscountCalculator from './components/DiscountCalculator';

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Discount Calculator</h1>
      
      </header>

      <main>
        <DiscountCalculator />
      </main>

      
    </div>
  );
}
