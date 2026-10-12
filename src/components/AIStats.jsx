function AIStats({expenses}){

const scannedReceipts=expenses.length;

const totalTracked=expenses.reduce((sum,item)=>sum+Number(item.amount),0);

const averageReceipt=scannedReceipts?Math.round(totalTracked/scannedReceipts):0;

const categoryCount={};

expenses.forEach(item=>{
categoryCount[item.category]=(categoryCount[item.category]||0)+1;
});

const topCategory=Object.keys(categoryCount).length?Object.entries(categoryCount).sort((a,b)=>b[1]-a[1])[0][0]:"None";

return(
<div className="analytics-panel">
<h2>🤖 AI Scanner Statistics</h2>
<div className="ai-stats-grid">
<div className="ai-stat-card">
<h3>{scannedReceipts}</h3>
<p>Receipts Scanned</p>
</div>
<div className="ai-stat-card">
<h3>₹{totalTracked.toLocaleString()}</h3>
<p>Money Tracked</p>
</div>
<div className="ai-stat-card">
<h3>{topCategory}</h3>
<p>Top Category</p>
</div>
<div className="ai-stat-card">
<h3>₹{averageReceipt}</h3>
<p>Average Receipt</p>
</div>
</div>
</div>
);

}

export default AIStats;