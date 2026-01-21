let products = JSON.parse(localStorage.getItem("products")) || [];

function save() {
  localStorage.setItem("products", JSON.stringify(products));
}

function show() {
  productList.innerHTML = "";
  products.forEach(p => {
    productList.innerHTML += `
      <div>
        <img src="${p.image}" width="100">
        <p>${p.name} - ₹${p.price}</p>
        <small>${p.category}</small>
      </div>
    `;
  });
}

function addProduct() {
  const p = {
    name: name.value,
    price: price.value,
    image: image.value,
    category: category.value
  };
  products.push(p);
  save();
  show();
}

show();