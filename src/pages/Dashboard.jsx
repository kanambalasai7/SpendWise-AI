import {useState,useEffect} from "react";
import {apiFetch} from "../services/api";import "./Dashboard.css";

import StatCard from "../components/StatCard";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import IncomeForm from "../components/IncomeForm";
import CustomPieChart from "../components/PieChart";
import MonthlyChart from "../components/MonthlyChart";
import QuickInsights from "../components/QuickInsights";

function getCurrentUserId() {
  const token = localStorage.getItem("token");

  if (!token) return null;

  try {
    const payload = JSON.parse(
      atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))
    );

    return payload.id;
  } catch (error) {
    console.error("Invalid token:", error);
    return null;
  }
}

function Dashboard({ groups }) {
  const [expensesList, setExpensesList] = useState([]);
  const [incomeList, setIncomeList] = useState(() => {
  const userId = getCurrentUserId();

  if (!userId) return [];

  const savedIncome = localStorage.getItem(`incomeList_${userId}`);

  return savedIncome ? JSON.parse(savedIncome) : [];
});
  const [selectedExpense, setSelectedExpense] =
    useState(null);
  const [searchTerm, setSearchTerm] =
    useState("");

  // =====================
  // Income
  // =====================

  function addIncome(amount, source) {
    setIncomeList((prev) => [
      ...prev,
      {
        source,
        amount,
      },
    ]);
  }

  // =====================
  // Expense
  // =====================

  function editExpense(expense) {
    setSelectedExpense(expense);
  }

  async function deleteExpense(id) {
   await apiFetch(`/expenses/${id}`,{
method:"DELETE",
});

    setExpensesList((prev) =>
      prev.filter(
        (expense) => expense.id !== id
      )
    );
  }

  async function updateExpense(id, amount, category, title) {
  const res = await apiFetch(`/expenses/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: title,
      amount: Number(amount),
      category: category,
    }),
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || "Failed to update expense");
  }

  const updatedExpense = await res.json();

  setExpensesList((prev) =>
    prev.map((expense) =>
      expense.id === id
        ? {
            ...expense,
            title: updatedExpense.title,
            category: updatedExpense.category,
            amount: updatedExpense.amount,
          }
        : expense
    )
  );

  setSelectedExpense(null);
}

  // =====================
  // Fetch Expenses
  // =====================
useEffect(() => {
  const userId = getCurrentUserId();

  if (userId) {
    localStorage.setItem(
      `incomeList_${userId}`,
      JSON.stringify(incomeList)
    );
  }
}, [incomeList]);

  useEffect(() => {
    apiFetch("/expenses")
.then((res)=>res.json())
.then((data)=>{
   const formatted=data.map((expense)=>({
id:expense._id,
title:expense.title,
category:expense.category,
amount:expense.amount,
date:expense.date,
}));

        setExpensesList(formatted);
      });
  }, []);

  // =====================
  // Calculations
  // =====================

  const totalExpense =
    expensesList.reduce(
      (sum, expense) =>
        sum + Number(expense.amount),
      0
    );

  const totalIncome =
    incomeList.reduce(
      (sum, income) =>
        sum + Number(income.amount),
      0
    );

  const balance =
    totalIncome - totalExpense;

  const filteredExpenses =
    expensesList.filter((expense) =>
      expense.category
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        )
    );

  const categorySummary =
    expensesList.reduce(
      (summary, expense) => {
        const category =
          expense.category.toLowerCase();

        summary[category] =
          (summary[category] || 0) +
          Number(expense.amount);

        return summary;
      },
      {}
    );

  // =====================
  // Splitwise
  // =====================

  const totalGroups = groups.length;

  const totalMembers =
    groups.reduce(
      (sum, group) =>
        sum + group.members.length,
      0
    );

  const totalGroupExpenses =
    groups.reduce(
      (sum, group) =>
        sum +
        group.expenses.reduce(
          (gSum, expense) =>
            gSum + expense.amount,
          0
        ),
      0
    );

  const groupTotals =
    groups.map((group) => ({
      name: group.name,

      total:
        group.expenses.reduce(
          (sum, expense) =>
            sum + expense.amount,
          0
        ),
    }));

  const mostExpensiveGroup =
    groupTotals.length > 0
      ? groupTotals.reduce(
          (max, current) =>
            current.total > max.total
              ? current
              : max
        )
      : null;
return (
  <div className="dashboard">

    {/* Header */}

    <div className="dashboard-header">

      <div>

        <h1>
          👋 Welcome Back
        </h1>

        <p>
          Manage your personal and
          shared expenses in one place.
        </p>

      </div>

      <input
        className="dashboard-search"
        type="text"
        placeholder="🔍 Search Expenses..."

        value={searchTerm}

        onChange={(e) =>
          setSearchTerm(e.target.value)
        }
      />

    </div>

    {/* Cards */}

    <div className="dashboard-cards">

      <StatCard
        icon="💰"
        title="Balance"
        amount={`₹${Number(balance).toFixed(2)}`}
        color="#2563EB"
      />

      <StatCard
        icon="💵"
        title="Income"
        amount={`₹${Number(totalIncome).toFixed(2)}`}
        color="#16A34A"
      />

      <StatCard
        icon="💸"
        title="Expense"
        amount={`₹${Number(totalExpense).toFixed(2)}`}
        color="#DC2626"
      />

      <StatCard
        icon="👥"
        title="Groups"
        amount={totalGroups}
        color="#9333EA"
      />

    </div>

    {/* Forms */}

    <div className="dashboard-forms">

      <div className="form-card">

        <h2>
          💵 Add Income
        </h2>

        <IncomeForm
          addIncome={addIncome}
        />

      </div>

      <div className="form-card">

        <h2>
          💸 Add Expense
        </h2>

        <ExpenseForm
          updateExpense={updateExpense}
          selectedexpense={selectedExpense}
        />

      </div>

    </div>

    {/* Analytics */}

    <div className="dashboard-grid">

      <div className="dashboard-panel">

        <h2>
          Recent Expenses
        </h2>
        <ExpenseList
  expenses={filteredExpenses}
  deleteExpense={deleteExpense}
  editExpense={editExpense}
/>

</div>
<div className="dashboard-panel">
  <h2>📊 Expense Analytics</h2>
  <CustomPieChart
    categorySummary={categorySummary}
  />
  <div className="category-summary">
    <h3>
      Category Summary
    </h3>

    {Object.entries(categorySummary).length === 0 ? (

      <p>No Expenses Yet</p>

    ) : (

      Object.entries(categorySummary).map(
        ([category, amount]) => (

          <div
            key={category}
            className="summary-row"
          >

            <span>
              {category}
            </span>

            <strong>
              ₹{Number(amount).toFixed(2)}
            </strong>

          </div>

        )
      )

    )}

  </div>

</div>

</div>
<MonthlyChart expenses={expensesList}/>
<QuickInsights expenses={expensesList}/>

{/* Splitwise */}

<div className="dashboard-section">

  <h2>
    👥 Splitwise Overview
  </h2>

  <div className="dashboard-cards">

    <StatCard
      icon="👥"
      title="Members"
      amount={totalMembers}
      color="#7C3AED"
    />

    <StatCard
      icon="💰"
      title="Group Expense"
      amount={`₹${Number(totalGroupExpenses).toFixed(2)}`}
      color="#EA580C"
    />

    <StatCard
      icon="🏆"
      title="Top Group"
      amount={
        mostExpensiveGroup
          ? mostExpensiveGroup.name
          : "No Group"
      }
      subtitle={
        mostExpensiveGroup
          ? `₹${mostExpensiveGroup.total}`
          : ""
      }
      color="#059669"
    />

  </div>

</div>

</div>
);
}

export default Dashboard;