import {useEffect,useState} from "react";
import "./Analytics.css";
import {apiFetch} from "../services/api";
import AnalyticsCards from "../components/AnalyticsCards";
import MonthlyTrendChart from "../components/MonthlyTrendChart";
import WeeklyChart from "../components/WeeklyChart";
import CustomPieChart from "../components/PieChart";
import TopExpenses from "../components/TopExpenses";
import AIStats from "../components/AIStats";

function Analytics(){

const [expenses,setExpenses]=useState([]);

useEffect(()=>{

async function fetchExpenses(){

try{

const res=await apiFetch("/expenses");

const data=await res.json();

setExpenses(data);

}catch(err){

console.log(err);

}

}

fetchExpenses();

},[]);

const categorySummary=expenses.reduce((summary,item)=>{

summary[item.category]=(summary[item.category]||0)+Number(item.amount);

return summary;

},{});

return(

<div className="analytics-page">

<div className="analytics-header">

<h1>📊 Analytics</h1>

<p>Track your spending with detailed insights.</p>

</div>

<AnalyticsCards expenses={expenses}/>

<MonthlyTrendChart expenses={expenses}/>

<div className="analytics-grid">

<WeeklyChart expenses={expenses}/>

<div className="analytics-panel">

<h2>🥧 Category Distribution</h2>

<CustomPieChart
categorySummary={categorySummary}
/>

</div>

</div>

<TopExpenses expenses={expenses}/>

<AIStats expenses={expenses}/>

</div>

);

}

export default Analytics;