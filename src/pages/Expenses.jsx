import {useEffect,useState} from "react";
import {apiFetch} from "../services/api";
import "./Expenses.css";
import ReceiptScanner from "../components/ReceiptScanner";

function Expense() {
  const [expenses, setExpenses] = useState([]);

  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");
  const [editingId, setEditingId] = useState(null);

  // =======================
  // FETCH
  // =======================

  async function fetchExpenses() {
   const res=await apiFetch("/expenses");

    const data = await res.json();

    setExpenses(data);
  }

  useEffect(() => {
    fetchExpenses();
  }, []);

  // =======================
  // ADD / UPDATE
  // =======================

  async function saveExpense() {
    if (!title || !amount) return;

    const body = {
      title,

      amount: Number(amount),

      category,

      date,
    };

    if (editingId) {
      await apiFetch(`/expenses/${editingId}`,{
method:"PUT",
headers:{
"Content-Type":"application/json",
},
body:JSON.stringify(body),
});
    } else {
     await apiFetch("/expenses",{
method:"POST",
headers:{
"Content-Type":"application/json",
},
body:JSON.stringify(body),
});
    }

    setTitle("");

    setAmount("");

    setCategory("Food");

    setDate("");

    setEditingId(null);

    fetchExpenses();
  }

  // =======================
  // DELETE
  // =======================

  async function deleteExpense(id) {
    await apiFetch(`/expenses/${id}`,{
method:"DELETE",
});

    fetchExpenses();
  }

  // =======================
  // EDIT
  // =======================

  function editExpense(expense) {
    setEditingId(expense._id);

    setTitle(expense.title);

    setAmount(expense.amount);

    setCategory(expense.category);

    setDate(expense.date ? expense.date.substring(0, 10) : "");
  }

  // =======================
  // FILTER
  // =======================

  const filteredExpenses = expenses.filter((expense) => {
    return expense.title

      .toLowerCase()

      .includes(search.toLowerCase());
  });

  const totalExpense = filteredExpenses.reduce(
    (sum, item) => sum + item.amount,

    0,
  );

  return (
    <div className="expense-page">
      <div className="expense-header">
        <div>
          <h1>💰 Expenses</h1>
          <p>Manage all your personal expenses.</p>
        </div>

        <div className="expense-actions">
          <input
            type="text"
            placeholder="🔍 Search expense..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="expense-search"
          />
        </div>
      </div>

      <div className="expense-summary">
        <div className="summary-card">
          <h3>Total Expenses</h3>
          <h2>₹{Number(totalExpense).toFixed(2)}</h2>
          <p>{filteredExpenses.length} Expense(s)</p>
        </div>
      </div>

      <div className="expense-form-card">
        <h2>{editingId ? "✏ Edit Expense" : "➕ Add Expense"}</h2>
        <ReceiptScanner
          setTitle={setTitle}
          setAmount={setAmount}
          setCategory={setCategory}
          setDate={setDate}
        />

        <div className="expense-form">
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

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
            <option>Entertainment</option>
            <option>Bills</option>
            <option>Health</option>
            <option>Education</option>
            <option>Other</option>
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <button onClick={saveExpense}>
            {editingId ? "Update Expense" : "Add Expense"}
          </button>
        </div>
      </div>

      <div className="expense-table">
        <div className="expense-table-header">
          <span>Title</span>
          <span>Category</span>
          <span>Amount</span>
          <span>Date</span>
          <span>Actions</span>
        </div>

        {filteredExpenses.length === 0 ? (
          <div className="empty-expense">No Expenses Found</div>
        ) : (
          filteredExpenses.map((expense) => (
            <div key={expense._id} className="expense-row">
              <span>{expense.title}</span>

              <span>{expense.category}</span>

<span className="expense-amount">
  ₹{Number(expense.amount).toFixed(2)}
</span>
              <span>
                {expense.date
                  ? new Date(expense.date).toLocaleDateString()
                  : "-"}
              </span>

              <div className="expense-buttons">
                <button
                  className="edit-btn"
                  onClick={() => editExpense(expense)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteExpense(expense._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Expense;
