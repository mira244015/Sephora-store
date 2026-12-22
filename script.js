const products = [
    {name: "Matte Lipstick", price: 24, category: "Makeup", image: "image/Matte.Lipstick.jfif.jpeg"},
    {name: "Foundation", price: 38, category: "Makeup", image: "image/Foundation.jfif.jpeg"},
    {name: "Mascara", price: 19, category: "Makeup", image: "image/Mascara.jfif.jpeg"},
    {name: "Moisturizer", price: 32, category: "Skincare", image: "image/Moisturizer.jfif.jpeg"},
    {name: "Vitamin C Serum", price: 45, category: "Skincare", image: "image/VitaminC.jfif.jpeg"},
    {name: "Cleanser", price: 18, category: "Skincare", image: "image/Cleanser.jfif.jpeg"},
    {name: "Sunscreen", price: 26, category: "Skincare", image: "image/Sunscreen.jfif.jpeg"},
    {name: "Rose Perfume", price: 89, category: "Fragrance", image: "image/Rose-perfum.jfif.jpeg"},
    {name: "Citrus Perfume", price: 72, category: "Fragrance", image: "image/perfume.jfif.jpeg"},
    {name: "kérastase hair mask", price: 28, category: "Hair", image:"image/kérastase.hair-mask.jfif.jpeg"},
    {name: "kérastase shampoo", price: 21, category: "Hair", image:"image/kérastase.shampoo.jfif.jpeg" },
    {name: "Charlotte Tilbury Blush", price: 34, category: "Makeup", image:"image/Charlotte-Tilbury.jfif.jpeg"}
];
let cart = [];
let wishlist = [];
let users = [];

// Navigation

function showPage(id) {

    if (id == "checkout" && getTotal() == 0) {
        alert("Your cart is empty");
        return;
    }

    let pages = document.querySelectorAll(".page");

    for (let i = 0; i < pages.length; i++) {
        pages[i].style.display = "none";
    }

    document.getElementById(id).style.display = "block";

    if (id == "products") {
        showProducts();
    }

    if (id == "wishlist") {
        showWishlist();
    }

    if (id == "cart") {
        showCart();
    }

    if (id == "checkout") {
        document.getElementById("checkoutTotal").innerHTML =
            "Total: $" + getTotal().toFixed(2);
    }

    window.scrollTo(0, 0);
}

// Product Card

function productCard(i) {

    let p = products[i];
let picture = p.name;

if (p.image != undefined) {
    picture = `<img src="${p.image}" class="product-img">`;
}
    return `
        <div class="product">

            <div onclick="showDetails(${i})">
    ${picture}
</div>


            <h3 style="cursor:pointer"
                onclick="showDetails(${i})">

                ${p.name}

            </h3>

            <p>$${p.price}</p>

            <button onclick="showDetails(${i})">
                Details
            </button>

            <button onclick="addToCart(${i})">
                Add to Cart
            </button>

            <button onclick="addWishlist(${i})">
                Wishlist
            </button>

        </div>
    `;
}

// Products and Search

function showProducts() {

    let result = "";

    let search =
        document.getElementById("search").value.toLowerCase();

    let category =
        document.getElementById("category").value;

    for (let i = 0; i < products.length; i++) {

        let p = products[i];

        if (p.name.toLowerCase().includes(search) &&
            (category == "All" || p.category == category)) {

            result = result + productCard(i);
        }
    }

    if (result == "") {
        result = "<p>No products found</p>";
    }

    document.getElementById("productList").innerHTML = result;
}

// Categories

function showCategory(category) {

    document.getElementById("category").value = category;

    document.getElementById("search").value = "";

    showPage("products");
}

// Product Description

function showDetails(i) {

    let p = products[i];

    document.getElementById("description").innerHTML = `

<img src="${p.image}" style="width:200px; height:200px; object-fit:contain;">

        <h1>${p.name}</h1>

        <p>Category: ${p.category}</p>

        <p>Discover ${p.name} from our beauty collection.</p>

        <h3>Price: $${p.price}</h3>

        <button onclick="addToCart(${i})">
            Add to Cart
        </button>

        <button onclick="addWishlist(${i})">
            Wishlist
        </button>

    `;

    showPage("details");
}

// Add to Cart

function addToCart(i) {

    if (cart[i] == undefined) {
        cart[i] = 0;
    }

    cart[i]++;

    alert("Added to Cart");
}

// Calculate Total

function getTotal() {

    let total = 0;

    for (let i = 0; i < products.length; i++) {

        if (cart[i] > 0) {

            total = total + products[i].price * cart[i];
        }
    }

    if (total > 0 && total <= 50) {

        total = total + 5.99;
    }

    return total;
}

// Display Cart

function showCart() {

    let result = "";

    for (let i = 0; i < products.length; i++) {

        if (cart[i] > 0) {

            result = result + `

                <tr>

                <td>
    <img src="${products[i].image}" style="width:70px; height:70px; object-fit:contain;">
    <p>${products[i].name}</p>
</td>

                    <td>

                        <button onclick="changeQuantity(${i}, -1)">
                            -
                        </button>

                        ${cart[i]}

                        <button onclick="changeQuantity(${i}, 1)">
                            +
                        </button>

                    </td>

                    <td>$${products[i].price * cart[i]}</td>

                    <td>

                        <button onclick="removeCart(${i})">
                            Remove
                        </button>

                    </td>

                </tr>
            `;
        }
    }

    document.getElementById("cartList").innerHTML = result;

    document.getElementById("total").innerHTML =
        "Total: $" + getTotal().toFixed(2);
}

// Change Quantity

function changeQuantity(i, value) {

    cart[i] = cart[i] + value;

    if (cart[i] < 0) {
        cart[i] = 0;
    }

    showCart();
}

// Remove Product

function removeCart(i) {

    cart[i] = 0;

    showCart();
}

// Add to Wishlist

function addWishlist(i) {

    if (wishlist.includes(i)) {

        let index = wishlist.indexOf(i);

        wishlist.splice(index, 1);

        alert("Removed from Wishlist");

    } else {

        wishlist.push(i);

        alert("Added to Wishlist");
    }

    showWishlist();
}

// Display Wishlist

function showWishlist() {

    let result = "";

    for (let i = 0; i < wishlist.length; i++) {

        result = result + productCard(wishlist[i]);
    }

    if (wishlist.length == 0) {

        result = "<p>Your wishlist is empty</p>";
    }

    document.getElementById("wishList").innerHTML = result;
}

// Sign Up

function signUp() {

    let name =
        document.getElementById("name").value;

    let email =
        document.getElementById("email").value.toLowerCase();

    let password =
        document.getElementById("password").value;

    let confirm =
        document.getElementById("confirm").value;

    if (password != confirm) {

        alert("Passwords do not match");

        return false;
    }

    for (let i = 0; i < users.length; i++) {

        if (users[i].email == email) {

            alert("Email already exists");

            return false;
        }
    }

    users.push({

        name: name,

        email: email,

        password: password

    });

    alert("Account created successfully");

    showPage("signin");

    return false;
}

// Sign In

function signIn() {

    let email =
        document.getElementById("loginEmail").value.toLowerCase();

    let password =
        document.getElementById("loginPassword").value;

    for (let i = 0; i < users.length; i++) {

        if (users[i].email == email &&
            users[i].password == password) {

            document.getElementById("welcome").textContent =
                "Welcome " + users[i].name;

            alert("Login successful");

            showPage("home");

            return false;
        }
    }

    alert("Incorrect email or password");

    return false;
}

// Checkout

function placeOrder() {

    if (getTotal() == 0) {

        alert("Your cart is empty");

        return false;
    }

    alert("Demo order placed successfully!");

    cart = [];

    showPage("home");

    return false;
}

showPage("home");
