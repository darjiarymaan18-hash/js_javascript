let p = JSON.parse(localStorage.getItem("p")) || [], eid = null;

const save = () => localStorage.setItem("p", JSON.stringify(p));

const show = () => {
  productList.innerHTML = "";
  p.forEach(x => productList.innerHTML +=
    `<div>
      ${x.name} ₹${x.price}
      <button onclick="editProduct(${x.id})">Edit</button>
    </div>`
  );
};

function addProduct() {
  eid
    ? p = p.map(x => x.id === eid ? { ...x, name:name.value, price:price.value } : x)
    : p.push({ id:Date.now(), name:name.value, price:price.value });
  eid = null; save(); show();
}

function editProduct(id) {
  let x = p.find(x => x.id === id);
  name.value = x.name; price.value = x.price; eid = id;
}

show();