const form = document.getElementById("productForm");
const productList = document.getElementById("productList");

function addProduct() {

    // 1. Collect input values
    const title = document.getElementById("title").value.trim();
    const price = document.getElementById("price").value.trim();
    const image = document.getElementById("image").value.trim();
    const category = document.getElementById("category").value.trim();

    // 2. Validation (name & price required)
    if (title === "" || price === "") {
        alert("Product title and price are required");
        return;
    }

    // 3. Format product data
    const product = {
        title: title,
        price: price,
        image: image,
        category: category
    };

    // 4. Add product dynamically to list
    const productDiv = document.createElement("div");
    productDiv.classList.add("product");

    productDiv.innerHTML = `
        <img src="${product.image}" alt="${product.title}">
        <h3>${product.title}</h3>
        <p>Price: ₹${product.price}</p>
        <p>Category: ${product.category}</p>
    `;

    productList.appendChild(productDiv);

    // 5. Clear form
    form.reset();
}

// Form submit event
form.addEventListener("submit", function (e) {
    e.preventDefault();
    addProduct();
});