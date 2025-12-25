import React from 'react';

const CURRENCIES = [
  { code: 'NGN', label: 'NGN — ₦' },
  { code: 'GHS', label: 'GHS — GH₵' },
  { code: 'USD', label: 'USD — $' },
  { code: 'EUR', label: 'EUR — €' },
  { code: 'GBP', label: 'GBP — £' },
  { code: 'INR', label: 'INR — ₹' },
  { code: 'JPY', label: 'JPY — ¥' },
];

const CurrencySelector = ({ currency, setCurrency }) => {
  return (
    <div className="currency-row">
      <label className="currency-label">Currency</label>
      <select className="currency-select" value={currency} onChange={(e) => setCurrency(e.target.value)}>
        {CURRENCIES.map(c => (
          <option key={c.code} value={c.code}>{c.label}</option>
        ))}
      </select>
    </div>
  );
};

export default CurrencySelector;
