const productsContainer = document.getElementById("products");
const cartContainer = document.getElementById("cart");
const cartBtn = document.getElementById("cartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");

let cart = {};
let showingCart = false;

// ✅ Fetch products from API
async function fetchProducts() {
  try {
    const res = await fetch("https://dummyjson.com/products");
    const data = await res.json();
    displayProducts( data.products );
     console.log(data.products); // For debugging
  } catch (err) {
    console.error("Error fetching products:", err);
  }
}

// ✅ Display products
function displayProducts(products) {
  productsContainer.innerHTML = "";
  products.forEach((product) => {
    let currentImageIndex = 0;

    const productCard = document.createElement("div");
    productCard.classList.add("product");

    productCard.innerHTML = `
          <div class="img_con">
            <button class="prevBtn">&lt;</button>
            <img src="${product.images[0]}" alt="${product.title}">
            <button class="nextBtn">&gt;</button>
          </div>
          <div class="card_footer">
            <h3>${product.title}</h3>
            <p>Price: $${product.price}</p>
            <button class="addToCartBtn">Add to Cart</button>
          </div>
        `;

    const imgEl = productCard.querySelector("img");
    productCard.querySelector(".prevBtn").addEventListener("click", () => {
      currentImageIndex =
        (currentImageIndex - 1 + product.images.length) % product.images.length;
      imgEl.src = product.images[currentImageIndex];
    });

    productCard.querySelector(".nextBtn").addEventListener("click", () => {
      currentImageIndex = (currentImageIndex + 1) % product.images.length;
      imgEl.src = product.images[currentImageIndex];
    });

    productCard.querySelector(".addToCartBtn").addEventListener("click", () => {
      addToCart(product);
    });

    productsContainer.appendChild(productCard);
  });
}

// ✅ Add product to cart
function addToCart(product) {
  if (cart[product.id]) {
    cart[product.id].quantity++;
  } else {
    cart[product.id] = { ...product, quantity: 1 };
  }

  alert(`${product.title} added to cart!`);
}

// ✅ Display Cart
function displayCart() {
  cartContainer.innerHTML = "";
  for (let id in cart) {
    const item = cart[id];
    const cartItem = document.createElement("div");
    cartItem.classList.add("cart_item");

    cartItem.innerHTML = `
          <span>${item.title}</span>
          <span>Price: $${item.price}</span>
          <span>Quant: ${item.quantity}</span>
          <button class="increase">+</button>
          <button class="decrease">-</button>
          <button class="remove">Remove</button>
        `;

    cartItem.querySelector(".increase").addEventListener("click", () => {
      item.quantity++;
      displayCart();
    });

    cartItem.querySelector(".decrease").addEventListener("click", () => {
      if (item.quantity > 1) {
        item.quantity--;
      } else {
        delete cart[id];
      }
      displayCart();
    });

    cartItem.querySelector(".remove").addEventListener("click", () => {
      delete cart[id];
      displayCart();
    });

    cartContainer.appendChild(cartItem);
  }
}

// ✅ Toggle between cart and products
cartBtn.addEventListener("click", () => {
  showingCart = !showingCart;
  if (showingCart) {
    productsContainer.style.display = "none";
    cartContainer.classList.add("show");
    checkoutBtn.style.display = "block";
    displayCart();
  } else {
    productsContainer.style.display = "flex";
    cartContainer.classList.remove("show");
    checkoutBtn.style.display = "none";
  }
});

// ✅ Checkout button
checkoutBtn.addEventListener("click", () => {
  let total = 0;
  for (let id in cart) {
    total += cart[id].price * cart[id].quantity;
  }
  alert(`Total amount to be paid: $${total}`);
});

// Initial fetch
fetchProducts();
