//Handles the form state internally, passes data up to App


import { useState } from 'react';

const AddTransaction = ({ onAdd, currency }) => {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('Expense');
  const [category, setCategory] = useState('Food');

  const onSubmit = (e) => {
    e.preventDefault();
    if (!text) return alert('Please enter a description');
    if (amount === '' || isNaN(Number(amount)) || Number(amount) <= 0) return alert('Please enter a valid amount');

    const signedAmount = type === 'Income' ? Number(amount) : -Number(amount);

    onAdd({ text, amount: signedAmount, category });

    setText('');
    setAmount('');
  };

  return (
    <div className="form-section">
      <h3>Add New Transaction</h3>
      <form onSubmit={onSubmit}>
        <div className="form-control">
          <label>Description</label>
          <input value={text} onChange={(e) => setText(e.target.value)} type="text" placeholder="e.g. Textbooks" />
        </div>

        <div className="form-control">
          <label>Type</label>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <label><input type="radio" checked={type === 'Expense'} onChange={() => setType('Expense')} /> Expense</label>
            <label><input type="radio" checked={type === 'Income'} onChange={() => setType('Income')} /> Income</label>
          </div>
        </div>

        <div className="form-control">
          <label>{type} Amount ({currency})</label>
          <input value={amount} onChange={(e) => setAmount(e.target.value)} type="number" placeholder="e.g. 50" />
        </div>

        <div className="form-control">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="Food">Food 🍔</option>
            <option value="Transport">Transport 🚌</option>
            <option value="Education">Education 📚</option>
            <option value="Bills">Bills 🧾</option>
            <option value="Entertainment">Fun 🎉</option>
            <option value="Income">Income 💰</option>
          </select>
        </div>
        <button className="btn">Add Transaction</button>
      </form>
    </div>
  );
};

export default AddTransaction;