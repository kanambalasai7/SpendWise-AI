import { useState } from "react";

function IncomeForm({ addIncome }) {
  const [source, setSource] = useState("");
  const [amount, setAmount] = useState("");

  function handleSubmit() {
    if (!source || !amount) return;

    addIncome(amount, source);

    setSource("");
    setAmount("");
  }

  return (
    <>
      <input
        type="text"
        placeholder="Income Source"
        value={source}
        onChange={(e) => setSource(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={handleSubmit}>
        Add Income
      </button>
    </>
  );
}

export default IncomeForm;