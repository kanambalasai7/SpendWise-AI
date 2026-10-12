import {LineChart,Line,XAxis,YAxis,Tooltip,ResponsiveContainer,CartesianGrid} from "recharts";

function MonthlyTrendChart({expenses}){

const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const monthlyData=months.map((month,index)=>{

const total=expenses.reduce((sum,item)=>{

if(!item.date)return sum;

const expenseDate=new Date(item.date);

if(expenseDate.getMonth()===index){
return sum+Number(item.amount);
}

return sum;

},0);

return{
month,
amount:total,
};

});

return(

<div className="analytics-panel">

<h2>📈 Monthly Expense Trend</h2>

<div style={{width:"100%",height:320}}>

<ResponsiveContainer>

<LineChart data={monthlyData}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="month"/>

<YAxis/>

<Tooltip/>

<Line
type="monotone"
dataKey="amount"
stroke="#2563eb"
strokeWidth={3}
dot={{r:5}}
activeDot={{r:8}}
/>

</LineChart>

</ResponsiveContainer>

</div>

</div>

);

}

export default MonthlyTrendChart;