
let productList = document.getElementById('product-list');
let addBtn = document.getElementById('add-btn');

addBtn.addEventListener('click', () => {
    let name = document.getElementById('product-name').value.trim();
    let price = document.getElementById('product-price').value.trim();
    let image = document.getElementById('product-image').value.trim() || "https://via.placeholder.com/300";

    if(name === "" || price === "") {
        alert("Please enter product name and price");
        return;
    }

    let li = document.createElement('li');
    li.innerHTML = `
        <div class="product">
          <h2>${name}</h2>
          <img src="${image}" alt="${name}">
          <p>Price: ₹${price}</p>
        </div>
    `;
    productList.appendChild(li);

    // Clear input fields
    document.getElementById('product-name').value = "";
    document.getElementById('product-price').value = "";
    document.getElementById('product-image').value = "";
});