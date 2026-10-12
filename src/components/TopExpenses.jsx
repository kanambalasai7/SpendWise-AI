function TopExpenses({expenses}){

const topExpenses=[...expenses].sort((a,b)=>b.amount-a.amount).slice(0,5);

return(
<div className="analytics-panel">
<h2>🏆 Top 5 Highest Expenses</h2>
{topExpenses.length===0?(
<p>No Expenses Found</p>
):(
topExpenses.map((expense,index)=>(
<div className="top-expense-row" key={expense._id||expense.id}>
<div className="top-left">
<span className="rank">#{index+1}</span>
<div>
<h4>{expense.title}</h4>
<p>{expense.category}</p>
</div>
</div>
<strong>₹{Number(expense.amount).toLocaleString()}</strong>
</div>
))
)}
</div>
);

}

export default TopExpenses;