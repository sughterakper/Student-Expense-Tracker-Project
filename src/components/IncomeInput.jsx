const IncomeInput = ({ income, setIncome, currency }) => {
  const handleChange = (e) => {
    const val = e.target.value;
    // eslint-disable-next-line no-console
    console.log('IncomeInput change:', val);
    setIncome(val === '' ? '' : Number(val));
  };

  return (
    <div className="budget-container">
      <label>Monthly Allowance / Salary ({currency}):</label>
      <input
        type="number"
        className="budget-input"
        value={income === '' ? '' : income}
        onChange={handleChange}
      />
    </div>
  );
};

export default IncomeInput;
