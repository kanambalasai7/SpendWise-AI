import { useState, useEffect } from "react";
import { apiFetch } from "../services/api";

function ExpenseForm({ updateExpense, selectedexpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    if (selectedexpense) {
      setTitle(selectedexpense.title || "");
      setAmount(selectedexpense.amount || "");
      setCategory(selectedexpense.category || "");
    }
  }, [selectedexpense]);

  async function handleAddExpense() {
    if (!title || !amount || !category) return;

    try {
      if (selectedexpense) {
        await updateExpense(selectedexpense.id, amount, category, title);
      } else {
        const res = await apiFetch("/expenses", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: title,
            amount: Number(amount),
            category: category,
            date: new Date().toISOString(),
          }),
        });

        if (!res.ok) {
          const errorData = await res.json();
          throw new Error(errorData.message || "Failed to add expense");
        }

        window.location.reload();
      }

      setTitle("");
      setAmount("");
      setCategory("");
    } catch (error) {
      console.error("Error adding expense:", error);
      alert(error.message || "Failed to add expense");
    }
  }

  return (
    <>
      <input
        type="text"
        placeholder="Expense Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <button onClick={handleAddExpense}>
        {selectedexpense ? "Update Expense" : "Add Expense"}
      </button>
    </>
  );
}

export default ExpenseForm;
