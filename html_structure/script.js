const form = document.getElementById("productForm");
const productList = document.getElementById("productList");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const price = document.getElementById("price").value;
    const image = document.getElementById("image").value;
    const category = document.getElementById("category").value;

    const productDiv = document.createElement("div");
    productDiv.classList.add("product");

    productDiv.innerHTML = `
        <img src="${image}">
        <h3>${title}</h3>
        <p>Price: ₹${price}</p>
        <p>Category: ${category}</p>
    `;

    productList.appendChild(productDiv);

    form.reset();
});