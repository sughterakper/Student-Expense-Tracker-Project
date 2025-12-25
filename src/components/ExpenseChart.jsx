//


import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const ExpenseChart = ({ transactions }) => {
  const categories = {};
  
  transactions.forEach(t => {
    if (t.amount < 0) {
      categories[t.category] = (categories[t.category] || 0) + Math.abs(t.amount);
    }
  });

  const chartData = {
    labels: Object.keys(categories),
    datasets: [{
      data: Object.values(categories),
      backgroundColor: ['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#2ecc71'],
      borderWidth: 1,
    }],
  };

  return (
    <div className="chart-container" style={{height:'250px', position:'relative', marginBottom: '20px'}}>
       {Object.keys(categories).length > 0 ? (
         <Doughnut data={chartData} options={{ maintainAspectRatio: false }} /> 
       ) : (
         <p style={{textAlign: 'center', marginTop: '50px', color: '#888'}}>No expenses yet 📉</p>
       )}
    </div>
  );
};

export default ExpenseChart;