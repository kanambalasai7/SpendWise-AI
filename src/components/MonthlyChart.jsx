import {BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer,CartesianGrid} from "recharts";

function MonthlyChart({expenses}){

const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const monthlyData=months.map((month,index)=>{
const total=expenses.reduce((sum,expense)=>{
if(!expense.date)return sum;
const expenseDate=new Date(expense.date);
if(expenseDate.getMonth()===index){
return sum+Number(expense.amount);
}
return sum;
},0);

return{
month,
amount:total,
};

});

return(
<div className="dashboard-panel">
<h2>📈 Monthly Expenses</h2>
<div style={{width:"100%",height:300}}>
<ResponsiveContainer>
<BarChart data={monthlyData}>
<CartesianGrid strokeDasharray="3 3"/>
<XAxis dataKey="month"/>
<YAxis/>
<Tooltip/>
<Bar
dataKey="amount"
fill="#2563eb"
radius={[8,8,0,0]}
/>

</BarChart>

</ResponsiveContainer>

</div>

</div>

);

}

export default MonthlyChart;