
  let products = [
    { title: "Mobile", price: 15000, category: "electronics" },
    { title: "Laptop", price: 50000, category: "electronics" },
    { title: "Shirt", price: 1000, category: "fashion" },
    { title: "Jeans", price: 2000, category: "fashion" }
  ];

  let filteredProducts = [...products];

  function displayProducts(list) {
    let ul = document.getElementById("productList");
    ul.innerHTML = "";

    list.forEach(p => {
      ul.innerHTML += `<li>${p.title} - ₹${p.price} (${p.category})</li>`;
    });
  }

  // Initial load
  displayProducts(filteredProducts);

  // 🔍 Search by title
  function searchProduct() {
    let search = document.getElementById("searchInput").value.toLowerCase();
    filteredProducts = products.filter(p =>
      p.title.toLowerCase().includes(search)
    );
    displayProducts(filteredProducts);
  }

  // 🔃 Sort by price
  function sortProduct(value) {
    if (value === "low") {
      filteredProducts.sort((a, b) => a.price - b.price);
    } else if (value === "high") {
      filteredProducts.sort((a, b) => b.price - a.price);
    }
    displayProducts(filteredProducts);
  }

  // 🧩 Filter by category
  function filterProduct(category) {
    if (category === "all") {
      filteredProducts = [...products];
    } else {
      filteredProducts = products.filter(p => p.category === category);
    }
    displayProducts(filteredProducts);
  }