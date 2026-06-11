let total = 0;

function addExpense(){

    let amount =
    Number(document.getElementById("amount").value);

    total += amount;

    document.getElementById("total").innerText = total;

    document.getElementById("amount").value = "";
}
