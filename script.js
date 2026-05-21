
const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 2999,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 4999,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'Gaming Mouse',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 4,
    name: 'Sneakers',
    price: 3499,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 5,
    name: 'Laptop',
    price: 55999,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 6,
    name: 'Mobile Phone',
    price: 25999,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1000&auto=format&fit=crop'
  }
];

let cart = [];

const productsContainer = document.getElementById('products');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const searchInput = document.getElementById('searchInput');

function displayProducts(items) {
  productsContainer.innerHTML = '';

  items.forEach(product => {
    const productCard = document.createElement('div');
    productCard.classList.add('product-card');

    productCard.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div class="product-info">
        <h3>${product.name}</h3>
        <p class="price">₹${product.price}</p>
        <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;

    productsContainer.appendChild(productCard);
  });
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  cart.push(product);
  updateCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const div = document.createElement('div');
    div.classList.add('cart-item');

    div.innerHTML = `
      <span>${item.name}</span>
      <span>
        ₹${item.price}
        <button onclick="removeFromCart(${index})" style="margin-left:10px;padding:5px 10px;background:red;color:white;border:none;border-radius:5px;cursor:pointer;">
          Remove
        </button>
      </span>
    `;

    cartItems.appendChild(div);
  });

  cartTotal.innerText = total;
}

function checkout() {
  if (cart.length === 0) {
    alert('Your cart is empty!');
  } else {
    alert('Order placed successfully!');
    cart = [];
    updateCart();
  }
}

searchInput.addEventListener('keyup', (e) => {
  const value = e.target.value.toLowerCase();

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(value)
  );

  displayProducts(filteredProducts);
});

displayProducts(products);
