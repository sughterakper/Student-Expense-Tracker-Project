import React from 'react';
import { IncomeIcon, BalanceIcon, ExpenseIcon } from './Icons';

// Calculates totals and handles the "Over Budget" logic.

const SummaryCards = ({ transactions, budgetLimit, incomeValue, formatCurrency }) => {
  const amounts = transactions.map(t => t.amount);

  const transactionIncome = amounts
    .filter(amount => amount > 0)
    .reduce((acc, amount) => acc + amount, 0);

  const totalIncome = (Number(incomeValue) || 0) + transactionIncome;

  const expense = Math.abs(
    amounts
      .filter(item => item < 0)
      .reduce((acc, item) => acc + item, 0)
  );

  const total = totalIncome - expense;

  const isOverBudget = budgetLimit !== '' && expense > Number(budgetLimit);

  return (
    <div className="summary-container">
      <div className="summary-col">
        <div className="card income">
          <div className="card-head"><span className="card-icon"><IncomeIcon/></span><h3>Income</h3></div>
          <p className="amount">+{formatCurrency(totalIncome)}</p>
        </div>

        <div className="card balance">
          <div className="card-head"><span className="card-icon"><BalanceIcon/></span><h3>Balance</h3></div>
          <p className="amount">{formatCurrency(total)}</p>
        </div>
      </div>

      <div className="summary-col">
        <div className={`card expense ${isOverBudget ? 'over-budget' : ''}`}>
          <div className="card-head"><span className="card-icon"><ExpenseIcon/></span><h3>Expense</h3></div>
          <p className="amount">-{formatCurrency(expense)}</p>
          {isOverBudget && (
            <small className="over-note">⚠️ Over Limit!</small>
          )}
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;
