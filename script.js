let products = JSON.parse(localStorage.getItem("products")) || [];

function addProduct() {

    let name = document.getElementById("productName").value;
    let price = document.getElementById("productPrice").value;
    let quantity = document.getElementById("productQuantity").value;

    if (name === "" || price === "" || quantity === "") {
        alert("Please fill all fields!");
        return;
    }

    if (Number(price) <= 0 || Number(quantity) <= 0) {
        alert("Enter valid price and quantity!");
        return;
    }

    let product = {
        id: Date.now(),
        name: name,
        price: Number(price),
        quantity: Number(quantity)
    };

    products.push(product);

    displayProducts();

    document.getElementById("productName").value = "";
    document.getElementById("productPrice").value = "";
    document.getElementById("productQuantity").value = "";

    alert("Product Added Successfully!");
}

function displayProducts() {

    let productList = document.getElementById("productList");

    productList.innerHTML = "";
localStorage.setItem("products", JSON.stringify(products));
    products.forEach(function(product) {

        let item = document.createElement("div");

        let details = document.createElement("p");
        details.textContent =
            product.name + " | Price: ₹" +
            product.price + " | Quantity: " +
            product.quantity;

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {
            products = products.filter(function(p) {
                return p.id !== product.id;
            });

            displayProducts();
        };
let editButton = document.createElement("button");

editButton.textContent = "Edit";

editButton.onclick = function() {
    editProduct(product.id);
};

item.appendChild(editButton);
        item.appendChild(details);
        item.appendChild(deleteButton);

        productList.appendChild(item);

    });
}

function searchProduct() {
    let searchValue = document
        .getElementById("searchProduct")
        .value.toLowerCase();

    let items = document.querySelectorAll("#productList > div");

    items.forEach(function(item) {
        let productName = item.textContent.toLowerCase();

        item.style.display =
            productName.includes(searchValue) ? "block" : "none";
    });
}

function editProduct(id) {
    let product = products.find(function(p) {
        return p.id === id;
    });

    let newName = prompt("Enter new product name:", product.name);

    if (newName === null || newName.trim() === "") {
        return;
    }

    let newPrice = prompt("Enter new price:", product.price);

    if (newPrice === null || Number(newPrice) <= 0) {
        return;
    }

    let newQuantity = prompt("Enter new quantity:", product.quantity);

    if (newQuantity === null || Number(newQuantity) <= 0) {
        return;
    }

    product.name = newName.trim();
    product.price = Number(newPrice);
    product.quantity = Number(newQuantity);

    displayProducts();

    alert("Product Updated Successfully!");
}
