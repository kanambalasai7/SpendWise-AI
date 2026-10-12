function ExpenseList({expenses,deleteExpense,editExpense}){

if(expenses.length===0){
return(
<div className="empty-expenses">
<h3>No Expenses Yet 💸</h3>
<p>Start adding your expenses to see them here.</p>
</div>
);
}

return(
<div className="expense-table">

<div className="expense-table-header">
<span>Title</span>
<span>Category</span>
<span>Amount</span>
<span>Date</span>
<span>Actions</span>
</div>

{expenses.map((expense)=>(
<div
className="expense-row"
key={expense.id}
>

<span className="expense-title">
{expense.title}
</span>

<span className="expense-category">
{expense.category}
</span>

<span className="expense-amount">
₹{Number(expense.amount).toFixed(2)}
</span>

<span className="expense-date">
{expense.date?new Date(expense.date).toLocaleDateString():"-"}
</span>

<div className="expense-actions">
  <button
className="edit-btn"
onClick={()=>editExpense(expense)}
>
Edit
</button>

<button
className="delete-btn"
onClick={()=>deleteExpense(expense.id)}
>
Delete
</button>

</div>

</div>

))}

</div>

);

}

export default ExpenseList;