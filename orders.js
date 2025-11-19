// Load customers from localStorage or dummy list if not present
let customers = JSON.parse(localStorage.getItem("customers")) || [
  { id: 1, name: "Alice", email: "alice@email.com", phone: "9991112222" },
  { id: 2, name: "Bob", email: "bob@email.com", phone: "8881112222" },
  { id: 3, name: "Charlie", email: "charlie@email.com", phone: "7771112222" }
];

// Save customers back (if using dummy list first time)
localStorage.setItem("customers", JSON.stringify(customers));

const customerTableBody = document.getElementById("customerTableBody");
const orderTableBody = document.getElementById("orderTableBody");

// Populate Customers Table
customers.forEach(customer => {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${customer.id}</td>
    <td>${customer.name}</td>
    <td>${customer.email}</td>
    <td>${customer.phone}</td>
    <td><button onclick="showOrders('${customer.email}', '${customer.name}')">View Orders</button></td>
  `;
  customerTableBody.appendChild(tr);
});

// Function to show orders for selected customer
function showOrders(email, name) {
  const allOrders = JSON.parse(localStorage.getItem("orders")) || [];
  const userOrders = allOrders.filter(order => order.email === email);

  orderTableBody.innerHTML = ""; // clear previous orders

  if(userOrders.length === 0){
    orderTableBody.innerHTML = `<tr><td colspan="5">No orders found for ${name}</td></tr>`;
    return;
  }

  userOrders.forEach((order, index) => {
    order.items.forEach(item => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${index + 1}</td>
        <td>${name}</td>
        <td>${item.name}</td>
        <td>${item.quantity || 1}</td>
        <td>${order.status}</td>
      `;
      orderTableBody.appendChild(tr);
    });
  });
}
