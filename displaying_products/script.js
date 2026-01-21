function addProductToList(name, price, image, category) {
  const productList = document.getElementById("productList");

  const productDiv = document.createElement("div");
  productDiv.className = "product";

  productDiv.innerHTML = `
    <img src="${image}">
    <h3>${name}</h3>
    <p>Price: ₹${price}</p>
    <p>Category: ${category}</p>
  `;

  productList.appendChild(productDiv);
}

/* Example products */
addProductToList(
  "Mobile Phone",
  12000,
  "https://via.placeholder.com/200",
  "Electronics"
);

addProductToList(
  "Shoes",
  2500,
  "https://via.placeholder.com/200",
  "Fashion"
);
