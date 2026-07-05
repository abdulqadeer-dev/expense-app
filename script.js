// theme toggle

(() => {
  const themeToggle = document.querySelector("#darkModeToggle");
  const slider = document.querySelector(".slider");

  if (!themeToggle || !slider) return;

  const applyTheme = (isDark) => {
    themeToggle.checked = isDark;
    slider.classList.toggle("slider-active", isDark);
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  applyTheme((localStorage.getItem("theme") || "light") === "dark");

  themeToggle.addEventListener("change", () => applyTheme(themeToggle.checked));
})();

// render blocks
const nav = document.querySelector("nav");
const aside = document.querySelector("aside");

const dashboard = document.querySelector(".dashboard");
const dashboardBtn = document.querySelector(".dashboard-btn");

const settingsBtn = document.querySelector(".settings-btn");
const settingsDiv = document.querySelector(".settings");

const addTransactionBtn = document.querySelector("#add-transastion-btn");
const addTransactionDiv = document.querySelector(".add-transaction");

const registerBtn = document.querySelector("#register-btn");
const registerDiv = document.querySelector(".register");

const loginBtn = document.querySelector("#login-btn");
const loginDiv = document.querySelector(".login");

const closeAddTransaction = document.querySelector(".close-add-transaction");

// register and login
let isLogedIn = false;
let currentUser = null; 
let registeredUsers = JSON.parse(localStorage.getItem("registeredUsers")) || [];

const userRegisterBtn = document.querySelector(".register-btn");
const loginUserBtn = document.querySelector(".login-btn");

function createUser(userNameInput, passwordInput) {
  return {
    userName: userNameInput.value.trim(),
    password: passwordInput.value.trim(),
  };
}

userRegisterBtn.addEventListener("click", () => {
  const newUser = createUser(
    document.querySelector("#register-user-name"),
    document.querySelector("#register-password")
  );

  registeredUsers.push(newUser);

  localStorage.setItem("registeredUsers", JSON.stringify(registeredUsers));

  console.log(registeredUsers);

  alert("Registration Successful! You can now login.");

  displayNoneElems();
  loginDiv.style.display = "flex";
});

const nameInput = document.querySelector("#name");
const userNameElem = document.querySelector("#username");

loginUserBtn.addEventListener("click", () => {
  const loginUser = createUser(
    document.querySelector("#login-user-name"),
    document.querySelector("#login-password")
  );

  const registeredUser = registeredUsers.find(
    (user) =>
      user.userName === loginUser.userName &&
      user.password === loginUser.password
  );

  if (registeredUser) {
    isLogedIn = true;
    currentUser = registeredUser; 

    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    alert("Login Successful!");

    userNameElem.textContent = currentUser.userName;   
    nameInput.value = currentUser.userName;             

    displayNoneElems();
    aside.style.display = "block";
    nav.style.display = "flex";
    dashboard.style.display = "block";

    settingsBtn.classList.remove("option-active");
    dashboardBtn.classList.add("option-active");
  } else {
    alert("Incorrect username or password.");
  }
});


const savedCurrentUser = JSON.parse(localStorage.getItem("currentUser"));

if (savedCurrentUser) {
  
  isLogedIn = true;
  currentUser = savedCurrentUser;

  userNameElem.textContent = currentUser.userName;
  nameInput.value = currentUser.userName;

  displayNoneElems();
  aside.style.display = "block";
  nav.style.display = "flex";
  dashboard.style.display = "block";

  settingsBtn.classList.remove("option-active");
  dashboardBtn.classList.add("option-active");
} else {
  displayNoneElems();
  loginDiv.style.display = "flex";
}

// render blocks
function displayNoneElems() {
  loginDiv.style.display = "none";
  registerDiv.style.display = "none";
  nav.style.display = "none";
  aside.style.display = "none";
  dashboard.style.display = "none";
  settingsDiv.style.display = "none";
  addTransactionDiv.style.display = "none";
}

dashboardBtn.addEventListener("click", () => {
  displayNoneElems();
  aside.style.display = "block";
  nav.style.display = "flex";
  dashboard.style.display = "block";

  settingsBtn.classList.remove("option-active");
  dashboardBtn.classList.add("option-active");
});

settingsBtn.addEventListener("click", () => {
  displayNoneElems();
  settingsDiv.style.display = "block";
  nav.style.display = "flex";
  aside.style.display = "block";

  dashboardBtn.classList.remove("option-active");
  settingsBtn.classList.add("option-active");
});

addTransactionBtn.addEventListener("click", () => {
  addTransactionDiv.style.display = "flex";
});

registerBtn.addEventListener("click", () => {
  displayNoneElems();
  registerDiv.style.display = "flex";
});

loginBtn.addEventListener("click", () => {
  displayNoneElems();
  loginDiv.style.display = "flex";
});

closeAddTransaction.addEventListener("click", () => {
  addTransactionDiv.style.display = "none";
});


const logoutBtn = document.querySelector("#logout");

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("currentUser");

  isLogedIn = false;
  currentUser = null;

  displayNoneElems();
  loginDiv.style.display = "flex";

  const loginUserNameInput = document.querySelector("#login-user-name");
  const loginPasswordInput = document.querySelector("#login-password");

  if (loginUserNameInput) loginUserNameInput.value = "";
  if (loginPasswordInput) loginPasswordInput.value = "";
});

// Add Transaction
const ctx = document.getElementById("myChart");

let expenseChart = new Chart(ctx, {
  type: "bar",
  data: {
    labels: ["Income", "Expenses"],
    datasets: [
      {
        label: "Income",
        data: [0, 0],
        backgroundColor: "#16a34a",
        borderWidth: 0,
      },
      {
        label: "Expenses",
        data: [0, 0],
        backgroundColor: "#dc2626",
        borderWidth: 0,
      },
    ],
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: "top",
        align: "center",
        fullSize: true,
        labels: {
          padding: 20,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        min: 0,
        max: 6000,
      },
    },
  },
});

function calculateYValue(highestValue) {
  const step = 500;
  const defaultMax = 6000;

  if (highestValue === 0) {
    return defaultMax;
  }

  let newMax = Math.ceil(highestValue / step) * step;

  if (newMax === highestValue) {
    newMax += step;
  }
  return newMax;
};

function updateChart(transactions = null) {
  let incomeValue = totalIncome;
  let expenseValue = totalExpense;

  if (transactions !== null) {
    incomeValue = 0;
    expenseValue = 0;

    transactions.forEach((transaction) => {
      if (transaction.transactionType === "expense") {
        expenseValue += transaction.transactionAmount;
      } else {
        incomeValue += transaction.transactionAmount;
      }
    });
  }

  const highestValue = Math.max(incomeValue, expenseValue);
  const yAxisMax = calculateYValue(highestValue);

  expenseChart.data.datasets[0].data = [incomeValue, 0];
  expenseChart.data.datasets[1].data = [0, expenseValue];

  expenseChart.options.scales.y.max = yAxisMax;

  expenseChart.update();
}

const addTransactionForm = document.querySelector("#add-transaction-form");
const transactionTypeInput = document.querySelector("#transaction-type");

const transactionDescriptionInput = document.querySelector(
  "#transaction-description",
);
const transactionDescription = transactionDescriptionInput.value;

const transactionAmountInput = document.querySelector("#transaction-amount");
const transactionAmount = transactionAmountInput.value;

const addTransactionDateInput = document.querySelector("#transaction-date");
addTransactionDateInput.value = new Date().toISOString().split("T")[0];

const transactionCategoryInput = document.querySelector(
  "#transaction-category",
);
const transactionCategory = transactionCategoryInput.value;

const submitTransactionBtn = document.querySelector(".save-transaction");
const transactionTableBody = document.querySelector("#transactionTableBody");

// cards values
const currentBalanceElem = document.querySelector("#current-balance");
const totalIncomeElem = document.querySelector("#total-income");
const totalExpenseElem = document.querySelector("#total-expense");
const totalTransactionsElem = document.querySelector("#total-transactions");
const clearAllDataBtn = document.querySelector("#reset-data");

let currentBalance = 0;
let totalIncome = 0;
let totalExpense = 0;
let totalTransactions = 0;

let allTransactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateCards() {
  totalIncome = 0;
  totalExpense = 0;
  currentBalance = 0;
  totalTransactions = allTransactions.length;

  allTransactions.forEach((transaction) => {
    if (transaction.transactionType === "expense") {
      totalExpense += transaction.transactionAmount;
      currentBalance -= transaction.transactionAmount;
    } else {
      totalIncome += transaction.transactionAmount;
      currentBalance += transaction.transactionAmount;
    }
  });

  totalIncomeElem.textContent = `${currentCurrencySymbol}${totalIncome}`;
  totalExpenseElem.textContent = `${currentCurrencySymbol}${totalExpense}`;

  currentBalanceElem.textContent =
    currentBalance < 0
      ? `-${currentCurrencySymbol}${Math.abs(currentBalance)}`
      : `${currentCurrencySymbol}${currentBalance}`;

  totalTransactionsElem.textContent = totalTransactions;

  updateChart();
}

addTransactionForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const amount = Number(transactionAmountInput.value);

  const singleTransaction = {
    transactionType: transactionTypeInput.value,
    transactionDescription: transactionDescriptionInput.value,
    transactionAmount: amount,
    transactionDate: addTransactionDateInput.value,
    transactionCategory: transactionCategoryInput.value,
  };

  if (selectedTransaction === null) {
    allTransactions.push(singleTransaction);
  } else {
    allTransactions[selectedTransaction] = singleTransaction;
    selectedTransaction = null;
  }

  localStorage.setItem("transactions", JSON.stringify(allTransactions));

  renderTable(allTransactions);
  updateCards();

  addTransactionDiv.style.display = "none";
  addTransactionForm.reset();
  addTransactionDateInput.value = new Date().toISOString().split("T")[0];
});

function renderTable(transactions) {
  transactionTableBody.innerHTML = "";

  transactions.forEach((transaction, index) => {
    const tr = document.createElement("tr");
    const isIncome = transaction.transactionType === "income";

    const amountSign = isIncome ? "+" : "-";
    const amountClass = isIncome ? "income-tr-amount" : "expense-tr-amount";

    tr.innerHTML = `
      <td>${transaction.transactionDate}</td>
      <td>${transaction.transactionDescription}</td>
      <td class="transaction-category">
        <span>${transaction.transactionCategory}</span>
      </td>
      <td class="${amountClass}">${amountSign}${currentCurrencySymbol}${transaction.transactionAmount}</td>
      <td class="actions">
        <i class="ri-pencil-fill edit-transaction" data-index="${index}"></i>
        <i class="ri-delete-bin-7-fill delete-transaction"></i>
      </td>
    `;

    transactionTableBody.appendChild(tr);
  });
}

let selectedTransaction = null;

transactionTableBody.addEventListener("click", (event) => {
  if (event.target.classList.contains("edit-transaction")) {
    const index = event.target.dataset.index;

    selectedTransaction = index;

    const transaction = allTransactions[index];

    transactionTypeInput.value = transaction.transactionType;
    transactionDescriptionInput.value = transaction.transactionDescription;
    transactionAmountInput.value = transaction.transactionAmount;
    addTransactionDateInput.value = transaction.transactionDate;
    transactionCategoryInput.value = transaction.transactionCategory;

    addTransactionDiv.style.display = "flex";
  }

  if (event.target.classList.contains("delete-transaction")) {
    const index = event.target.dataset.index;

    allTransactions.splice(index, 1);

    localStorage.setItem("transactions", JSON.stringify(allTransactions));

    renderTable(allTransactions);
    updateCards();
  }
});

const searchInput = document.querySelector("#searchInput");

searchInput.addEventListener("input", (event) => {
  const searchText = event.target.value.toLowerCase();

  if (searchText === "") {
    renderTable(allTransactions);
    return;
  }

  const filteredTransactions = allTransactions.filter((transaction) => {
    const description = transaction.transactionDescription.toLowerCase();
    const category = transaction.transactionCategory.toLowerCase();
    const amount = transaction.transactionAmount.toString();

    return (
      description.includes(searchText) ||
      category.includes(searchText) ||
      amount.includes(searchText)
    );
  });

  renderTable(filteredTransactions);
});

const typeFilterInput = document.querySelector("#type-filter");

typeFilterInput.addEventListener("change", (event) => {
  const selectedType = event.target.value.toLowerCase();

  if (selectedType === "all") {
    renderTable(allTransactions);
    updateChart();
    return;
  }

  const filteredTransactions = allTransactions.filter(
    (transaction) => transaction.transactionType.toLowerCase() === selectedType,
  );

  renderTable(filteredTransactions);
  updateChart(filteredTransactions);
});

clearAllDataBtn.addEventListener("click", () => {
  const isConfirmed = confirm(
    "Are you sure you want to reset all data? This will permanently delete all your transactions."
  );

  if (!isConfirmed) return;

  allTransactions = [];

  currentBalance = 0;
  totalIncome = 0;
  totalExpense = 0;
  totalTransactions = 0;

  currentBalanceElem.textContent = `${currentCurrencySymbol}0`;
  totalIncomeElem.textContent = `${currentCurrencySymbol}0`;
  totalExpenseElem.textContent = `${currentCurrencySymbol}0`;
  totalTransactionsElem.textContent = "0";

  localStorage.setItem("transactions", JSON.stringify(allTransactions));

  renderTable(allTransactions);

  updateChart();
});

const currencyElems = document.querySelectorAll(".currency");
const currencyInput = document.querySelector("#currency");
const saveChangesElem = document.querySelector(".save-changes");
let currentCurrencySymbol = localStorage.getItem("currency") || currencyInput.value || "$";

currencyInput.value = currentCurrencySymbol;
currencyElems.forEach((btn) => {
  btn.textContent = currentCurrencySymbol;
});

saveChangesElem.addEventListener("click", () => {
  if (currentUser) {
    const oldUserName = currentUser.userName;
    const newUserName = nameInput.value;
    const registeredUserIndex = registeredUsers.findIndex(
      (user) =>
        user.userName === oldUserName && user.password === currentUser.password
    );

    if (registeredUserIndex !== -1) {
      registeredUsers[registeredUserIndex].userName = newUserName;
      localStorage.setItem("registeredUsers", JSON.stringify(registeredUsers));
    }

    currentUser.userName = newUserName;

    localStorage.setItem("currentUser", JSON.stringify(currentUser));
  }

  currencyElems.forEach((btn) => {
    userNameElem.textContent = nameInput.value;
    btn.textContent = currencyInput.value;
  });

  localStorage.setItem("currency", currencyInput.value);

  currentCurrencySymbol = currencyInput.value;
  updateCards();
  renderTable(allTransactions);
});

renderTable(allTransactions);
updateCards();