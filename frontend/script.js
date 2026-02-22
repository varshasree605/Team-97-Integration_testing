let selectedPrice = 0;
let userBalance = 0;

// Update balance from input
function updateBalance() {
  userBalance = Number(document.getElementById("balance").value);
  document.getElementById("currentBalance").innerText = userBalance;
}

// Select product
function selectProduct(price, element) {
  selectedPrice = price;
  document.getElementById("price").value = price;

  // Remove previous selection
  const products = document.querySelectorAll(".product");
  products.forEach(p => p.classList.remove("selected"));

  // Highlight selected
  element.classList.add("selected");
}

// Place order
async function placeOrder() {
  if (!userBalance || !selectedPrice) {
    alert("Please enter balance and select a product");
    return;
  }

  try {
    const response = await fetch('http://localhost:3000/order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        balance: userBalance,
        price: selectedPrice
      })
    });

    const data = await response.json();

    const resultElement = document.getElementById("result");
    resultElement.innerText = data.message;

    if (data.message === "Order Success") {
      resultElement.style.color = "green";

      // Deduct balance
      userBalance -= selectedPrice;

      // Update display
      document.getElementById("currentBalance").innerText = userBalance;

    } else {
      resultElement.style.color = "red";
    }

  } catch (error) {
    console.error(error);
    alert("Error connecting to server");
  }
}
