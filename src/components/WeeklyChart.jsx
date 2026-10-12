import {BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer,CartesianGrid} from "recharts";

function WeeklyChart({expenses}){

const days=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

const weeklyData=days.map((day,index)=>{

const total=expenses.reduce((sum,item)=>{

if(!item.date)return sum;

const expenseDate=new Date(item.date);

if(expenseDate.getDay()===index){
return sum+Number(item.amount);
}

return sum;

},0);

return{
day,
amount:total,
};

});

return(
<div className="analytics-panel">
<h2>📅 Weekly Spending</h2>
<div style={{width:"100%",height:280}}>
<ResponsiveContainer>
<BarChart data={weeklyData}>
<CartesianGrid strokeDasharray="3 3"/>
<XAxis dataKey="day"/>
<YAxis/>
<Tooltip/>
<Bar dataKey="amount" fill="#2563eb" radius={[8,8,0,0]}/>
</BarChart>
</ResponsiveContainer>
</div>
</div>
);

}

export default WeeklyChart;