let records = JSON.parse(localStorage.getItem("records")) || [];


// LOGIN FUNCTION
function loginUser(){

    let name = document.getElementById("fullname").value;
    let email = document.getElementById("email").value;

    if(name === "" || email === ""){
        alert("Please fill all fields");
        return;
    }

    localStorage.setItem("user", JSON.stringify({name,email}));

    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("mainPage").classList.remove("hidden");

    loadRecords();
}


// ADD INCOME / EXPENSE
function addRecord(){

    let date = document.getElementById("date").value;
    let amount = Number(document.getElementById("amount").value);
    let type = document.getElementById("type").value;

    if(date === "" || amount === ""){
        alert("Fill all fields");
        return;
    }

    if(type === "expense"){
        amount = -amount;
    }

    records.push({date,amount});

    localStorage.setItem("records",JSON.stringify(records));

    loadRecords();

    document.getElementById("amount").value="";
}


// LOAD & CALCULATE
function loadRecords(){

    let list = document.getElementById("recordList");
    list.innerHTML="";

    let total = 0;

    records.forEach((rec,index)=>{

        total += rec.amount;

        let li = document.createElement("li");
        li.textContent =
            `${rec.date} : Rs ${rec.amount}`;

        list.appendChild(li);
    });

    document.getElementById("balance").innerText = total;
}


// AUTO LOGIN IF SAVED
window.onload = function(){

    let user = localStorage.getItem("user");

    if(user){
        document.getElementById("loginPage").classList.add("hidden");
        document.getElementById("mainPage").classList.remove("hidden");
        loadRecords();
    }
}