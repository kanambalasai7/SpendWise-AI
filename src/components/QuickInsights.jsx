function QuickInsights({ expenses }) {
  const totalTransactions = expenses.length;

  const totalExpense = expenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  const averageExpense = totalTransactions
    ? Math.round(totalExpense / totalTransactions)
    : 0;

  const highestExpense =
    expenses.length > 0
      ? expenses.reduce((max, item) =>
          Number(item.amount) > Number(max.amount) ? item : max
        )
      : null;

  const categoryTotals = {};

  expenses.forEach((item) => {
    const category = item.category || "Other";

    categoryTotals[category] =
      (categoryTotals[category] || 0) + Number(item.amount);
  });

  const topCategory =
    Object.keys(categoryTotals).length > 0
      ? Object.entries(categoryTotals).sort(
          (a, b) => b[1] - a[1]
        )[0]
      : null;

  const topCategoryName = topCategory ? topCategory[0] : "None";

  const topCategoryAmount = topCategory ? topCategory[1] : 0;

  const topCategoryPercentage = totalExpense
    ? Math.round((topCategoryAmount / totalExpense) * 100)
    : 0;

  const averageDailyExpense = totalExpense
    ? Math.round(totalExpense / 30)
    : 0;

  let spendingMessage = "Your spending is under control.";

  if (topCategoryPercentage >= 40) {
    spendingMessage = `${topCategoryName} takes a large part of your total spending.`;
  } else if (topCategoryPercentage >= 25) {
    spendingMessage = `Keep an eye on your ${topCategoryName} expenses.`;
  }

  return (
    <div className="dashboard-panel">
      <h2>⚡ Smart Spending Insights</h2>

      <div className="insight-card">
        <span>Total Transactions</span>
        <strong>{totalTransactions}</strong>
      </div>

      <div className="insight-card">
        <span>Average Expense</span>
        <strong>₹{averageExpense}</strong>
      </div>

      <div className="insight-card">
        <span>Highest Expense</span>
        <strong>
          {highestExpense
            ? `${highestExpense.title || highestExpense.category} • ₹${highestExpense.amount}`
            : "None"}
        </strong>
      </div>

      <div className="insight-card">
        <span>Highest Spending Category</span>
        <strong>
          {topCategory
            ? `${topCategoryName} • ₹${topCategoryAmount}`
            : "None"}
        </strong>
      </div>

      <div className="insight-card">
        <span>Category Contribution</span>
        <strong>{topCategoryPercentage}% of total expenses</strong>
      </div>

      <div className="insight-card">
        <span>Estimated Daily Average</span>
        <strong>₹{averageDailyExpense}</strong>
      </div>

      <div className="insight-card">
        <span>Spending Observation</span>
        <strong>{spendingMessage}</strong>
      </div>

      <div className="insight-card">
        <span>💡 Saving Tip</span>
        <strong>
          Try setting a monthly budget for {topCategoryName}.
        </strong>
      </div>
    </div>
  );
}

export default QuickInsights;