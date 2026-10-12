function AnalyticsCards({expenses}){

const totalExpense=expenses.reduce((sum,item)=>sum+Number(item.amount),0);

const totalTransactions=expenses.length;

const averageExpense=totalTransactions?Math.round(totalExpense/totalTransactions):0;

const categorySummary={};

expenses.forEach(item=>{
categorySummary[item.category]=(categorySummary[item.category]||0)+1;
});

const topCategory=Object.keys(categorySummary).length?Object.entries(categorySummary).sort((a,b)=>b[1]-a[1])[0][0]:"None";

return(
<div className="analytics-cards">
<div className="analytics-card">
<span>💰</span>
<h2>₹{totalExpense.toLocaleString()}</h2>
<p>Total Expense</p>
</div>
<div className="analytics-card">
<span>📊</span>
<h2>{totalTransactions}</h2>
<p>Transactions</p>
</div>
<div className="analytics-card">
<span>📈</span>
<h2>₹{averageExpense}</h2>
<p>Average Expense</p>
</div>
<div className="analytics-card">
<span>🏆</span>
<h2>{topCategory}</h2>
<p>Top Category</p>
</div>
</div>
);

}

export default AnalyticsCards;