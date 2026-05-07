const API_URL = "https://fakestoreapi.com/products/";

let allProducts = [];

const container = document.getElementById("productContainer");
const statusText = document.getElementById("status");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");
const sortPrice = document.getElementById("sortPrice");

fetch(API_URL)
  .then(res => res.json())
  .then(data => {
    allProducts = data;
    statusText.style.display = "none";

    populateCategories(data);
    displayProducts(data);
  })
  .catch(() => {
    statusText.innerText = "Failed to load data";
  });

function displayProducts(data) {
  container.innerHTML = "";

  data.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${product.image}" />
      <h3>${product.title.slice(0, 50)}</h3>
      <p><strong>$${product.price}</strong></p>
      <p>${product.description.slice(0, 60)}...</p>
      <button onclick="viewMore(${product.id})">View More</button>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;

    container.appendChild(card);
  });
}

function viewMore(id) {
  const product = allProducts.find(p => p.id === id);
  alert(`
${product.title}

${product.description}

Price: $${product.price}
Category: ${product.category}
  `);
}

searchInput.addEventListener("input", filterProducts);

categoryFilter.addEventListener("change", filterProducts);

sortPrice.addEventListener("change", filterProducts);

function filterProducts() {
  let filtered = [...allProducts];

  const searchValue = searchInput.value.toLowerCase();
  filtered = filtered.filter(p =>
    p.title.toLowerCase().includes(searchValue)
  );

  const categoryValue = categoryFilter.value;
  if (categoryValue !== "all") {
    filtered = filtered.filter(p => p.category === categoryValue);
  }

  if (sortPrice.value === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortPrice.value === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  displayProducts(filtered);
}

function populateCategories(products) {
  const categories = [...new Set(products.map(p => p.category))];

  categories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.innerText = cat;
    categoryFilter.appendChild(option);
  });
}

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const product = allProducts.find(p => p.id === id);
  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added to cart!");
}