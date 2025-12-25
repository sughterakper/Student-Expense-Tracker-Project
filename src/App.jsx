import { useState, useEffect } from 'react';
import './App.css';

// Import Components
import BudgetControl from './components/BudgetControl';
import SummaryCards from './components/SummaryCards';
import ExpenseChart from './components/ExpenseChart';
import TransactionList from './components/TransactionList';
import AddTransaction from './components/AddTransaction';
import IncomeInput from './components/IncomeInput';
import CurrencySelector from './components/CurrencySelector';
import Login from './components/Login';

function App() {
  // --- STATE ---
  const [currentUser, setCurrentUser] = useState(() => {
    return localStorage.getItem('currentUser') || '';
  });

  const [page, setPage] = useState(() => {
    const user = localStorage.getItem('currentUser');
    return user ? 'settings' : 'login';
  });
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });
  const [settingsError, setSettingsError] = useState('');

  const storageKey = (key) => currentUser ? `${key}_${currentUser}` : key;

  const [transactions, setTransactions] = useState(() => {
    const user = localStorage.getItem('currentUser');
    const key = user ? `transactions_${user}` : 'transactions';
    const saved = localStorage.getItem(key) || localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : [];
  });

  const [currency, setCurrency] = useState(() => {
    const user = localStorage.getItem('currentUser');
    const saved = localStorage.getItem(user ? `currency_${user}` : 'currency');
    return saved || 'NGN';
  });

  const [budgetLimit, setBudgetLimit] = useState(() => {
    const user = localStorage.getItem('currentUser');
    const saved = localStorage.getItem(user ? `budgetLimit_${user}` : 'budgetLimit');
    return saved ? JSON.parse(saved) : '';
  });

  const [income, setIncome] = useState(() => {
    const user = localStorage.getItem('currentUser');
    const saved = localStorage.getItem(user ? `income_${user}` : 'income');
    return saved ? JSON.parse(saved) : '';
  });


  // --- EFFECTS ---
  useEffect(() => {
    const key = storageKey('transactions');
    localStorage.setItem(key, JSON.stringify(transactions));
    localStorage.setItem(storageKey('budgetLimit'), JSON.stringify(budgetLimit));
    localStorage.setItem(storageKey('income'), JSON.stringify(income));
    localStorage.setItem(storageKey('currency'), currency);

    // Debug logs to help diagnose missing expense rendering
    // eslint-disable-next-line no-console
    console.log('Transactions updated for', currentUser, transactions);
    // eslint-disable-next-line no-console
    console.log('Budget limit:', budgetLimit);
    // eslint-disable-next-line no-console
    console.log('Income value:', income);
  }, [transactions, budgetLimit, income, currency, currentUser]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('light-theme', theme === 'light');
    }
  }, [theme]);

  const formatCurrency = (value) => {
    if (value === '' || value == null || isNaN(Number(value))) return '';
    try {
      return new Intl.NumberFormat(undefined, { style: 'currency', currency }).format(Number(value));
    } catch (e) {
      return `${currency} ${Number(value).toFixed(2)}`;
    }
  };

  // --- ACTIONS ---
  const addTransaction = (transactionData) => {
    const newTransaction = {
      id: Math.floor(Math.random() * 100000000),
      ...transactionData // Spreads text, amount, category
    };
    setTransactions([...transactions, newTransaction]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const handleLogin = (username) => {
    // save currentUser, load per-user values
    localStorage.setItem('currentUser', username);
    setCurrentUser(username);

    const tx = localStorage.getItem(`transactions_${username}`) || '[]';
    setTransactions(JSON.parse(tx));

    const savedBudget = localStorage.getItem(`budgetLimit_${username}`);
    setBudgetLimit(savedBudget ? JSON.parse(savedBudget) : 1000);

    const savedIncome = localStorage.getItem(`income_${username}`);
    setIncome(savedIncome ? JSON.parse(savedIncome) : 0);

    const savedCurrency = localStorage.getItem(`currency_${username}`);
    setCurrency(savedCurrency || 'NGN');
    setPage('settings');
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser('');
    // reset to global/default values
    const saved = localStorage.getItem('transactions');
    setTransactions(saved ? JSON.parse(saved) : []);
    const savedBudget = localStorage.getItem('budgetLimit');
    setBudgetLimit(savedBudget ? JSON.parse(savedBudget) : 1000);
    const savedIncome = localStorage.getItem('income');
    setIncome(savedIncome ? JSON.parse(savedIncome) : 0);
    const savedCurrency = localStorage.getItem('currency');
    setCurrency(savedCurrency || 'NGN');
    setPage('login');
  };

  if (!currentUser) {
    return (
      <div className="container">
        <h1>Student Budget Tracker 🎓</h1>
        <Login onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <div className="container">
      <header className="app-header">
        <div className="brand">
          <span className="logo"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <rect width="24" height="24" rx="6" fill="url(#lg)" />
            <defs>
              <linearGradient id="lg" x1="0" x2="1">
                <stop offset="0" stopColor="#60a5fa" />
                <stop offset="1" stopColor="#7c3aed" />
              </linearGradient>
            </defs>
          </svg></span>
          <h1>Student Expense Tracker</h1>
        </div>
        <div className="header-actions">
          <button className="nav-btn" onClick={() => { setTheme(theme === 'dark' ? 'light' : 'dark'); }}>
            {theme === 'dark' ? <span style={{display:'inline-flex',verticalAlign:'middle'}}>☀️</span> : <span style={{display:'inline-flex',verticalAlign:'middle'}}>🌙</span>}
          </button>
        </div>
      </header>
      <div className="user-row">
        <div className="user-info">Logged in as <strong>{currentUser}</strong></div>
        <div className="user-actions">
          <button className="nav-btn" onClick={() => setPage('settings')}>Settings</button>
          <button className="nav-btn" onClick={() => setPage('tracker')}>Tracker</button>
          <button className="nav-btn logout" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {page === 'settings' && (
        <div className="settings-page">
          <h2>Settings</h2>
          <CurrencySelector currency={currency} setCurrency={setCurrency} />
          <IncomeInput income={income} setIncome={setIncome} currency={currency} />
          <BudgetControl 
            budgetLimit={budgetLimit} 
            setBudgetLimit={setBudgetLimit}
            currency={currency}
            formatCurrency={formatCurrency}
          />
          <div style={{ marginTop: 12 }}>
            {settingsError && <div className="error-msg">{settingsError}</div>}
            <button className="btn" onClick={() => {
              // validate income is a number
              if (income === '' || isNaN(Number(income))) {
                setSettingsError('Please enter a valid number for allowance');
                return;
              }
              setSettingsError('');
              setPage('tracker');
            }}>Continue to Tracker</button>
          </div>
        </div>
      )}

      {page === 'tracker' && (
        <div className="tracker-page">
          <div className="page-nav">
            <button className="nav-btn" onClick={() => setPage('tracker')}>Add Transaction</button>
            <button className="nav-btn" onClick={() => setPage('history')}>History</button>
          </div>

          <div className="main-content">
            <div className="tracker-grid">
              <SummaryCards 
                transactions={transactions} 
                budgetLimit={budgetLimit} 
                incomeValue={income}
                formatCurrency={formatCurrency}
              />

              <div className="tracker-panel">
                <AddTransaction onAdd={addTransaction} currency={currency} />

                <div className="visual-section">
                  <ExpenseChart transactions={transactions} />
                </div>
              </div>

              <div className="history-panel">
                <h3>Recent</h3>
                <TransactionList 
                  transactions={transactions.slice(-5).reverse()} 
                  deleteTransaction={deleteTransaction}
                  formatCurrency={formatCurrency}
                />
                <div style={{ marginTop: 8 }}>
                  <button className="btn" onClick={() => setPage('history')}>View Full History</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {page === 'history' && (
        <div className="history-page">
          <div className="page-nav">
            <button className="nav-btn" onClick={() => setPage('tracker')}>Back to Tracker</button>
          </div>
          <h2>History</h2>
          <TransactionList 
            transactions={transactions} 
            deleteTransaction={deleteTransaction}
            formatCurrency={formatCurrency}
          />
        </div>
      )}

      {/* Debug: show current transactions for troubleshooting */}
      <pre style={{whiteSpace: 'pre-wrap', background: '#fff', padding: 10, borderRadius: 6, marginTop: 20}}>{JSON.stringify(transactions, null, 2)}</pre>
      <footer className="app-footer">SUGHTER TERKAA-AKPER</footer>
    </div>
  );
}

export default App;