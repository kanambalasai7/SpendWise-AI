import {useState} from "react";
import {apiFetch} from "../services/api";
import "./Splitwise.css";

function Splitwise({ groups, setGroups }) {
  const [groupName, setGroupName] = useState("");

  const [selectedGroup, setSelectedGroup] =
    useState(null);

  const [memberName, setMemberName] =
    useState("");

  const [expenseName, setExpenseName] =
    useState("");

  const [expenseAmount, setExpenseAmount] =
    useState("");

  const [paidBy, setPaidBy] =
    useState("");

  // ===========================
  // FETCH GROUPS
  // ===========================

  async function fetchGroups() {
   const res=await apiFetch("/groups");

    const data = await res.json();

    setGroups(data);

    if (selectedGroup) {
      const updated = data.find(
        (group) =>
          group._id === selectedGroup._id
      );

      if (updated) {
        setSelectedGroup(updated);
      }
    }
  }

  // ===========================
  // CREATE GROUP
  // ===========================

  async function createGroup() {
    if (!groupName) return;

   await apiFetch(
"/groups",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          name: groupName,
        }),
      }
    );

    await fetchGroups();

    setGroupName("");
  }

  // ===========================
  // ADD MEMBER
  // ===========================

  async function addMember() {
    if (!memberName) return;

   await apiFetch(
`/groups/${selectedGroup._id}/member`,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          member: memberName,
        }),
      }
    );

    await fetchGroups();

    setMemberName("");
  }

  // ===========================
  // ADD EXPENSE
  // ===========================

  async function addExpense() {
    if (
      !expenseName ||
      !expenseAmount ||
      !paidBy
    )
      return;

   await apiFetch(
`/groups/${selectedGroup._id}/expense`,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          description: expenseName,

          amount: Number(expenseAmount),

          paidBy,
        }),
      }
    );

    await fetchGroups();

    setExpenseName("");

    setExpenseAmount("");

    setPaidBy("");
  }

  // ===========================
  // DELETE GROUP
  // ===========================

  async function deleteGroup(id) {
    await apiFetch(
`/groups/${id}`,
      {
        method: "DELETE",
      }
    );

    await fetchGroups();

    setSelectedGroup(null);
  }

  // ===========================
  // DELETE MEMBER
  // ===========================

  async function deleteMember(
    memberToDelete
  ) {
    await apiFetch(
`/groups/${selectedGroup._id}/member/${memberToDelete}`,
      {
        method: "DELETE",
      }
    );

    await fetchGroups();
  }

  // ===========================
  // DELETE EXPENSE
  // ===========================

  async function deleteExpense(
    expenseIndex
  ) {
   await apiFetch(
`/groups/${selectedGroup._id}/expense/${expenseIndex}`,
      {
        method: "DELETE",
      }
    );

    await fetchGroups();
  }

  // ===========================
  // BALANCES
  // ===========================

  const balances =
    selectedGroup?.members.reduce(
      (acc, member) => {
        acc[member] = 0;

        return acc;
      },
      {}
    ) || {};

  selectedGroup?.expenses.forEach(
    (expense) => {
      const share =
        expense.amount /
        selectedGroup.members.length;

      balances[expense.paidBy] +=
        expense.amount - share;

      selectedGroup.members.forEach(
        (member) => {
          if (
            member !== expense.paidBy
          ) {
            balances[member] -= share;
          }
        }
      );
    }
  );

  const creditors = [];

  const debtors = [];

  Object.entries(balances).forEach(
    ([member, balance]) => {
      if (balance > 0) {
        creditors.push({
          member,
          amount: balance,
        });
      }

      if (balance < 0) {
        debtors.push({
          member,
          amount: Math.abs(balance),
        });
      }
    }
  );

  const optimizedSettlements = [];

  const creditorsCopy =
    creditors.map((c) => ({ ...c }));

  const debtorsCopy =
    debtors.map((d) => ({ ...d }));

  let i = 0;

  let j = 0;

  while (
    i < debtorsCopy.length &&
    j < creditorsCopy.length
  ) {
    const debtor = debtorsCopy[i];

    const creditor = creditorsCopy[j];

    const transfer = Math.min(
      debtor.amount,
      creditor.amount
    );

    optimizedSettlements.push({
      from: debtor.member,

      to: creditor.member,

      amount: transfer,
    });

    debtor.amount -= transfer;

    creditor.amount -= transfer;

    if (debtor.amount === 0) i++;

    if (creditor.amount === 0) j++;
  }

  return (
    <div className="splitwise-page">

  {/* ==========================
          CREATE GROUP
  ========================== */}

  <div className="group-create-card">

    <div>

      <h2>👥 Splitwise Groups</h2>

      <p>
        Create groups and split expenses with your friends.
      </p>

    </div>

    <div className="group-create-form">

      <input
        type="text"
        placeholder="Enter Group Name"
        value={groupName}
        onChange={(e) =>
          setGroupName(e.target.value)
        }
      />

      <button onClick={createGroup}>
        Create Group
      </button>

    </div>

  </div>

  {/* ==========================
          GROUP LIST
  ========================== */}

  <div className="groups-grid">

    {groups.map((group) => (

      <div
        key={group._id || group.id}
        className="group-card"
        onClick={() =>
          setSelectedGroup(group)
        }
      >

        <div className="group-header">

          <h3>{group.name}</h3>

          <button
            onClick={(e) => {
              e.stopPropagation();
              deleteGroup(group._id || group.id);
            }}
          >
            Delete
          </button>

        </div>

        <div className="group-meta">

          <span>
            👥 {group.members.length} Members
          </span>

          <span>
            💰 ₹
            {group.expenses.reduce(
              (sum, expense) =>
                sum + expense.amount,
              0
            )}
          </span>

        </div>

      </div>

    ))}

  </div>

  {/* ==========================
        SELECTED GROUP
  ========================== */}

  {selectedGroup && (

    <div className="selected-group">

      <h2>
        👥 {selectedGroup.name}
      </h2>

      <div className="member-input">

        <input
          type="text"
          placeholder="Enter Member Name"
          value={memberName}
          onChange={(e) =>
            setMemberName(e.target.value)
          }
        />

        <button onClick={addMember}>
          Add Member
        </button>

      </div>

    </div>

  )}

  {/* ==========================
          MEMBERS
  ========================== */}

  {selectedGroup && (

    <div className="section-card">

      <h3>Members</h3>

      {selectedGroup.members.map((member) => (

        <div
          key={member}
          className="member-row"
        >

          <span>{member}</span>

          <button
            onClick={() =>
              deleteMember(member)
            }
          >
            Delete
          </button>

        </div>

      ))}

    </div>

  )}

  {/* ==========================
        ADD EXPENSE
  ========================== */}

  {selectedGroup && (

    <div className="section-card">

      <h3>
        💸 Add Expense
      </h3>

      <div className="expense-form">

        <input
          type="text"
          placeholder="Expense Name"
          value={expenseName}
          onChange={(e) =>
            setExpenseName(
              e.target.value
            )
          }
        />

        <input
          type="number"
          placeholder="Amount"
          value={expenseAmount}
          onChange={(e) =>
            setExpenseAmount(
              e.target.value
            )
          }
        />

        <select
          value={paidBy}
          onChange={(e) =>
            setPaidBy(e.target.value)
          }
        >

          <option value="">
            Select Member
          </option>

          {selectedGroup.members.map(
            (member) => (

              <option
                key={member}
                value={member}
              >
                {member}
              </option>

            )
          )}

        </select>

        <button onClick={addExpense}>
          Add Expense
        </button>

      </div>

    </div>

  )}
    {/* ==========================
        EXPENSE HISTORY
  ========================== */}

  {selectedGroup && (

    <div className="section-card">

      <h3>📋 Expense History</h3>

      {selectedGroup.expenses.length === 0 ? (

        <p className="no-settlement">
          No expenses added yet.
        </p>

      ) : (

        selectedGroup.expenses.map(
          (expense, index) => (

            <div
              key={expense._id || index}
              className="expense-card"
            >

              <div className="expense-header">

                <h4>
                  {expense.description}
                </h4>

                <p>
                  ₹{expense.amount}
                </p>

                <p>
                  Paid By:{" "}
                  <strong>
                    {expense.paidBy}
                  </strong>
                </p>

                <button
                  onClick={() =>
                    deleteExpense(index)
                  }
                >
                  Delete
                </button>

              </div>

            </div>

          )
        )

      )}

    </div>

  )}

  {/* ==========================
          BALANCES
  ========================== */}

  {selectedGroup && (

    <div className="section-card">

      <h2>
        💰 Net Balances
      </h2>

      {Object.entries(balances).map(
        ([member, balance]) => (

          <div
            key={member}
            className="balance-card"
          >

            <span>{member}</span>

            <span
              style={{
                color:
                  balance >= 0
                    ? "#16a34a"
                    : "#dc2626",
              }}
            >
              ₹{balance.toFixed(2)}
            </span>

          </div>

        )
      )}

      <h2
        style={{
          marginTop: "30px",
        }}
      >
        💸 Optimized Settlements
      </h2>

      {optimizedSettlements.length ===
      0 ? (

        <p className="no-settlement">
          🎉 All Settled Up
        </p>

      ) : (

        optimizedSettlements.map(
          (
            settlement,
            index
          ) => (

            <div
              key={index}
              className="settlement-card"
            >

              <strong>
                {settlement.from}
              </strong>

              {" owes "}

              <strong>
                {settlement.to}
              </strong>

              {" ₹"}

              {settlement.amount.toFixed(
                2
              )}

            </div>

          )
        )

      )}

    </div>

  )}

</div>
  );
}

export default Splitwise;