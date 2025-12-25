//Handles setting the monthly limit.

const BudgetControl = ({ budgetLimit, setBudgetLimit, currency }) => {
  return (
    <div className="budget-container">
      <label>Monthly Budget Limit ({currency}):</label>
      <input 
        type="number" 
        className="budget-input"
        value={budgetLimit === '' ? '' : budgetLimit} 
        onChange={(e) => setBudgetLimit(e.target.value === '' ? '' : Number(e.target.value))} 
      />
    </div>
  );
};

export default BudgetControl;