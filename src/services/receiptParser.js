export function parseReceipt(text){

const lines=text
.split("\n")
.map(line=>line.trim())
.filter(line=>line.length>0);

let title="Expense";
let amount="";
let date="";
let category="Other";

// STORE NAME

const ignoreWords=[
"road","street","lane","sector","city","state","india",
"phone","mobile","gst","tax","bill","receipt","invoice",
"cash","upi","address","pin","www","email","shop no",
"customer","table","server","order","terminal"
];

for(const line of lines){

const lower=line.toLowerCase();

if(
line.length>2 &&
line.length<35 &&
/^[a-zA-Z0-9 &.'-]+$/.test(line)&&
!ignoreWords.some(word=>lower.includes(word))
){
if(
!/item|qty|rate|amount|cashier|bill|invoice|tax/i.test(lower)
){
title=line;
}
break;
}

}

// TOTAL AMOUNT

const grand=text.match(/grand\s*total.*?(\d+(\.\d+)?)/i);

if(grand){

amount=grand[1];

if(amount.startsWith("3")&&amount.length===7){
amount=amount.substring(1);
}

}else{

const total=text.match(/total.*?(\d+(\.\d+)?)/i);

if(total){
amount=total[1];
}

}

// DATE

const datePatterns=[
/\d{2}[\/\-]\d{2}[\/\-]\d{4}/,
/\d{2}[\/\-]\d{2}[\/\-]\d{2}/,
/\d{4}[\/\-]\d{2}[\/\-]\d{2}/,
/[A-Za-z]{3}\s\d{1,2},\s\d{4}/
];

for(const pattern of datePatterns){

const match=text.match(pattern);

if(match){
date=match[0];
break;
}

}
// CATEGORY

const lower=text.toLowerCase();

if(/milk|bread|rice|pizza|burger|food|restaurant|grocery|fruit|vegetable|tea|coffee|mart|supermarket|cafe|bakery|hotel/.test(lower)){
category="Food";
}else if(/uber|ola|petrol|diesel|fuel|metro|bus|train|flight|taxi|parking|toll/.test(lower)){
category="Travel";
}else if(/amazon|flipkart|shopping|mall|shirt|shoe|dress|cloth|store/.test(lower)){
category="Shopping";
}else if(/hospital|medicine|medical|clinic|pharmacy|doctor/.test(lower)){
category="Health";
}else if(/movie|cinema|netflix|spotify|game|theatre/.test(lower)){
category="Entertainment";
}else if(/school|college|course|book|tuition|exam|library/.test(lower)){
category="Education";
}else if(/electricity|water|wifi|internet|gas|bill|recharge/.test(lower)){
category="Bills";
}

// FORMAT DATE

if(date){

if(date.includes("/")){

const parts=date.split("/");

if(parts.length===3){

const day=parts[0].padStart(2,"0");
const month=parts[1].padStart(2,"0");
const year=parts[2];

date=`${year}-${month}-${day}`;

}

}else if(date.includes("-")){

const parts=date.split("-");

if(parts.length===3){

const day=parts[0].padStart(2,"0");
const month=parts[1].padStart(2,"0");
const year=parts[2];

date=`${year}-${month}-${day}`;

}

}

}
if(!title)title="Expense";
if(!amount)amount="0";

return{
title,
amount,
category,
date,
};

}