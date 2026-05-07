const products = [
  {
    id: 1,
    title: "Headphones",
    price: 2999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
  },

  {
    id: 2,
    title: "Smart Watch",
    price: 4999,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12",
  },

  {
    id: 3,
    title: "Sneakers",
    price: 3999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
  },

  {
    id: 4,
    title: "Camera",
    price: 15999,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
  },
];

const productsContainer = document.getElementById("products");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const total = document.getElementById("total");

const cart = [];

// DISPLAY PRODUCTS

products.forEach((product) => {
  productsContainer.innerHTML += `

      <div class="card">

        <img src="${product.image}" />

        <div class="card-content">

          <h3>${product.title}</h3>

          <div class="price">₹${product.price}</div>

          <button class="add-btn"
          onclick="addToCart(${product.id})">
          Add To Cart
          </button>

        </div>

      </div>
      `;
});

// ADD TO CART

function addToCart(id) {
  const item = products.find((product) => product.id === id);

  const existing = cart.find((cartItem) => cartItem.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  updateCart();
}

// UPDATE CART

function updateCart() {
  cartItems.innerHTML = "";

  let totalPrice = 0;
  let totalItems = 0;

  cart.forEach((item) => {
    totalPrice += item.price * item.quantity;

    totalItems += item.quantity;

    cartItems.innerHTML += `

        <div class="cart-item">

          <img src="${item.image}" />

          <div class="cart-info">

            <h4>${item.title}</h4>

            <p>₹${item.price}</p>

            <div class="quantity">

              <button onclick="decreaseQty(${item.id})">
              -
              </button>

              <span>${item.quantity}</span>

              <button onclick="increaseQty(${item.id})">
              +
              </button>

            </div>

          </div>

        </div>
        `;
  });

  cartCount.innerText = totalItems;

  total.innerText = totalPrice;
}

// INCREASE

function increaseQty(id) {
  const item = cart.find((item) => item.id === id);

  item.quantity++;

  updateCart();
}

// DECREASE

function decreaseQty(id) {
  const item = cart.find((item) => item.id === id);

  if (item.quantity > 1) {
    item.quantity--;
  } else {
    const index = cart.findIndex((item) => item.id === id);

    cart.splice(index, 1);
  }

  updateCart();
}

// OPEN CART

document.getElementById("cartIcon").addEventListener("click", () => {
  document.getElementById("cart").classList.add("active");
});

// CLOSE CART

document.getElementById("closeCart").addEventListener("click", () => {
  document.getElementById("cart").classList.remove("active");
});

// CHECKOUT PAGE

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Cart is empty");

    return;
  }

  const checkoutItems = document.getElementById("checkoutItems");

  checkoutItems.innerHTML = "";

  cart.forEach((item) => {
    checkoutItems.innerHTML += `

        <div class="checkout-item">

          <img src="${item.image}" />

          <div>

            <h3>${item.title}</h3>

            <p>Price: ₹${item.price}</p>

            <p>Quantity: ${item.quantity}</p>

            <p>
            Total: ₹${item.price * item.quantity}
            </p>

          </div>

        </div>
        `;
  });

  document.getElementById("checkoutPage").classList.add("active");
});

// PAYMENT SUCCESS

document.getElementById("paymentForm").addEventListener("submit", (e) => {
  e.preventDefault();

  document.getElementById("checkoutPage").classList.remove("active");

  document.getElementById("successBox").classList.add("active");

  cart.length = 0;

  updateCart();

  setTimeout(() => {
    document.getElementById("successBox").classList.remove("active");
  }, 4000);
});
