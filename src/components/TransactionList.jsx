//Displays the history.


const TransactionList = ({ transactions, deleteTransaction, formatCurrency }) => {
  return (
    <>
      <h3>History</h3>
      <ul className="list">
        {transactions.map(t => (
          <li key={t.id} className={t.amount < 0 ? 'minus' : 'plus'}>
            {t.text} 
            <span>{t.amount < 0 ? '-' : '+'}{formatCurrency(Math.abs(t.amount))}</span>
            <button onClick={() => deleteTransaction(t.id)} className="delete-btn">x</button>
          </li>
        ))}
      </ul>
    </>
  );
};

export default TransactionList;