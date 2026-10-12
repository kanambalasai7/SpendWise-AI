import {useEffect,useState} from "react";
import "./Profile.css";
import {apiFetch} from "../services/api";
import ProfileCards from "../components/ProfileCards";

function Profile(){

const [expenses,setExpenses]=useState([]);
const [groups,setGroups]=useState([]);

const user=JSON.parse(localStorage.getItem("user"))||{
name:"User",
email:"No Email"
};

useEffect(()=>{

async function fetchData(){

try{

const expenseRes=await apiFetch("/expenses");

const expenseData=await expenseRes.json();

setExpenses(expenseData);

const groupRes=await apiFetch("/groups");

const groupData=await groupRes.json();

setGroups(groupData);

}catch(err){

console.log(err);

}

}

fetchData();

},[]);

const totalExpense=expenses.reduce((sum,item)=>sum+Number(item.amount),0);

const averageExpense=expenses.length?Math.round(totalExpense/expenses.length):0;

const highestExpense=expenses.length?[...expenses].sort((a,b)=>b.amount-a.amount)[0]:null;

const categoryCount={};

expenses.forEach(item=>{
categoryCount[item.category]=(categoryCount[item.category]||0)+1;
});

const favoriteCategory=Object.keys(categoryCount).length?Object.entries(categoryCount).sort((a,b)=>b[1]-a[1])[0][0]:"None";

return(

<div className="profile-page">

<div className="profile-header">

<h1>👤 My Profile</h1>

<p>Manage your account and monitor your financial journey.</p>

</div>

<div className="profile-hero">

<div className="profile-avatar">

{user.name.charAt(0).toUpperCase()}

</div>

<div className="profile-details">

<h2>{user.name}</h2>

<p>{user.email}</p>

<span className="member-badge">
⭐ Premium Member
</span>

</div>

</div>

<ProfileCards
expenses={expenses}
groups={groups}
/>

<div className="profile-panel">

<h2>📈 Spending Insights</h2>

<div className="insights-grid">

<div className="insight-box">

<h3>💰 Total Spent</h3>

<strong>₹{totalExpense.toLocaleString()}</strong>

</div>

<div className="insight-box">

<h3>📊 Average Expense</h3>

<strong>₹{averageExpense}</strong>

</div>

<div className="insight-box">

<h3>🏆 Highest Expense</h3>

<strong>{highestExpense?`${highestExpense.title} • ₹${highestExpense.amount}`:"No Data"}</strong>

</div>

<div className="insight-box">

<h3>🔥 Favorite Category</h3>

<strong>{favoriteCategory}</strong>

</div>

</div>

</div>

<div className="profile-panel">

<h2>🏅 Achievements</h2>

<div className="achievement-grid">

<div className="achievement-card">
<span>💸</span>
<h4>First Expense Added</h4>
<p>Started tracking expenses.</p>
</div>

<div className="achievement-card">
<span>🤖</span>
<h4>AI Scanner User</h4>
<p>Used AI receipt scanner.</p>
</div>

<div className="achievement-card">
<span>📊</span>
<h4>{expenses.length} Transactions</h4>
<p>Keep tracking your spending.</p>
</div>

<div className="achievement-card">
<span>👥</span>
<h4>{groups.length} Groups Joined</h4>
<p>Shared expense management.</p>
</div>

</div>

</div>

<div className="profile-panel">

<h2>⚙️ Account Information</h2>

<div className="profile-row">
<span>👤 Name</span>
<strong>{user.name}</strong>
</div>

<div className="profile-row">
<span>📧 Email</span>
<strong>{user.email}</strong>
</div>

<div className="profile-row">
<span>🤖 AI Scanner</span>
<strong>Enabled</strong>
</div>

<div className="profile-row">
<span>📱 App Version</span>
<strong>v1.0.0</strong>
</div>

<div className="profile-row">
<span>💾 Database</span>
<strong>MongoDB</strong>
</div>

<div className="profile-footer">

<p>Made with ❤️ using React, Node.js, Express, MongoDB & Gemini AI</p>

</div>

</div>

</div>

);

}

export default Profile;