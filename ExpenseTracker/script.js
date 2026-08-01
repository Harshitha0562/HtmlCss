let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];


function addTransaction(){

let text =
document.getElementById("text").value;


let amount =
Number(document.getElementById("amount").value);



let transaction = {

id:Date.now(),
text:text,
amount:amount

};


transactions.push(transaction);


updateUI();


localStorage.setItem(
"transactions",
JSON.stringify(transactions)
);


}



function updateUI(){

let list =
document.getElementById("list");


list.innerHTML="";


let income=0;
let expense=0;


transactions.forEach(t=>{


let li=document.createElement("li");


li.innerHTML =
`
${t.text}
<br>
₹${t.amount}
<button onclick="deleteTransaction(${t.id})">
Delete
</button>
`;


list.appendChild(li);



if(t.amount>0)
income+=t.amount;

else
expense+=Math.abs(t.amount);



});


document.getElementById("income").innerHTML=
"₹"+income;


document.getElementById("expense").innerHTML=
"₹"+expense;


document.getElementById("balance").innerHTML=
"₹"+(income-expense);


}



function deleteTransaction(id){


transactions =
transactions.filter(t=>t.id!==id);


localStorage.setItem(
"transactions",
JSON.stringify(transactions)
);


updateUI();

}


updateUI();