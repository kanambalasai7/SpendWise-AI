function ProfileCards({expenses,groups}){

const totalExpense=expenses.reduce((sum,item)=>sum+Number(item.amount),0);

const totalTransactions=expenses.length;

const totalGroups=groups.length;

const totalScans=expenses.length;

return(
<div className="profile-cards">
<div className="profile-card">
<span>💰</span>
<h2>₹{totalExpense.toLocaleString()}</h2>
<p>Total Expense</p>
</div>
<div className="profile-card">
<span>📊</span>
<h2>{totalTransactions}</h2>
<p>Transactions</p>
</div>
<div className="profile-card">
<span>👥</span>
<h2>{totalGroups}</h2>
<p>Groups Joined</p>
</div>
<div className="profile-card">
<span>🤖</span>
<h2>{totalScans}</h2>
<p>Receipts Scanned</p>
</div>
</div>
);

}

export default ProfileCards;