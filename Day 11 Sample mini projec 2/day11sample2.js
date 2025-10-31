let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function render() {
    const list = document.getElementById("list");
    list.innerHTML = "";
    let total = 0;

    expenses.forEach((item, i) => {
        total += parseFloat(item.amount);
        const li = document.createElement("li");
        li.innerHTML = `${item.name} - ₹${parseFloat(item.amount).toFixed(2)}
          <button class="delete" onclick="remove(${i})">X</button>`;
        list.appendChild(li);
    });

    document.getElementById("total").textContent = `Total: ₹${total.toFixed(2)}`;
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function add() {
    const name = document.getElementById("name").value.trim();
    const amount = document.getElementById("amount").value.trim();
    if (name && amount) {
        expenses.push({ name, amount });
        render();
        document.getElementById("name").value = "";
        document.getElementById("amount").value = "";
    }
}

function remove(index) {
    expenses.splice(index, 1);
    render();
}

function clearAll() {
    expenses = [];
    render();
}

render();
