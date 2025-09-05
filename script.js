// Variables globales
let currentPage = "home";
let cart = [];
let gameRunning = false;
let gameScore = 0;
let gameSpeed = 2;
let obstacles = [];
let player = { x: 50, y: 300, width: 30, height: 30, speed: 0, jumping: false };
let gameCanvas, gameCtx;

// Datos de productos
const products = {
  mujer1: {
    name: "Camisa de Mujer CM1",
    price: 25000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["blanco", "negro", "rojo", "azul", "gris", "verde", "beige"],
    stock: 15,
    image: "cm1.jpg",
  },
  mujer2: {
    name: "Camisa de Mujer CM2",
    price: 28000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["blanco", "negro", "rojo", "azul", "gris", "verde", "beige"],
    stock: 12,
    image: "cm2.jpg",
  },
  mujer3: {
    name: "Camisa de Mujer CM3",
    price: 25000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["blanco", "negro", "rojo", "azul", "gris", "verde", "beige"],
    stock: 18,
    image: "cm3.jpg",
  },
  mujer4: {
    name: "Camisa de Mujer CM4",
    price: 28000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["blanco", "negro", "rojo", "azul", "gris", "verde", "beige"],
    stock: 10,
    image: "cm4.jpg",
  },
  hombre1: {
    name: "Camisa de Hombre CH1",
    price: 25000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["blanco", "negro", "rojo", "azul", "gris", "verde", "beige"],
    stock: 20,
    image: "ch1.jpg",
  },
  hombre2: {
    name: "Camisa de Hombre CH2",
    price: 28000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["blanco", "negro", "rojo", "azul", "gris", "verde", "beige"],
    stock: 16,
    image: "ch2.jpg",
  },
  hombre3: {
    name: "Camisa de Hombre CH3",
    price: 25000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["blanco", "negro", "rojo", "azul", "gris", "verde", "beige"],
    stock: 14,
    image: "ch3.jpg",
  },
  hombre4: {
    name: "Camisa de Hombre CH4",
    price: 28000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["blanco", "negro", "rojo", "azul", "gris", "verde", "beige"],
    stock: 22,
    image: "ch4.jpg",
  },
};

// Inicialización
document.addEventListener("DOMContentLoaded", function () {
  initializeNavigation();
  initializeCarousel();
  initializeProductCards();
  initializeCart();
  initializeGame();
  initializeModal();
  updateCartDisplay();
});

// Navegación
function initializeNavigation() {
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetPage = this.getAttribute("href").substring(1);
      showPage(targetPage);

      // Cerrar menú móvil si está abierto
      mobileMenu.classList.add("hidden");
    });
  });

  mobileMenuBtn.addEventListener("click", function () {
    mobileMenu.classList.toggle("hidden");
  });
}

function showPage(pageId) {
  // Ocultar todas las páginas
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.add("hidden");
    page.classList.remove("active");
  });

  // Mostrar la página seleccionada
  const targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.classList.remove("hidden");
    targetPage.classList.add("active");
    currentPage = pageId;
  }

  // Mostrar/ocultar videojuego según la página
  const gameContainer = document.getElementById("game-container");
  if (pageId === "home" && window.innerWidth > 768) {
    gameContainer.style.display = "block";
    if (!gameRunning) {
      startGame();
    }
  } else {
    gameContainer.style.display = "none";
    if (gameRunning) {
      stopGame();
    }
  }
}

// Carrusel
function initializeCarousel() {
  const items = document.querySelectorAll(".carousel-item");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  let currentIndex = 0;

  function showItem(index) {
    items.forEach((item, i) => {
      item.classList.toggle("active", i === index);
    });
  }

  prevBtn.addEventListener("click", function () {
    currentIndex = (currentIndex - 1 + items.length) % items.length;
    showItem(currentIndex);
  });

  nextBtn.addEventListener("click", function () {
    currentIndex = (currentIndex + 1) % items.length;
    showItem(currentIndex);
  });

  // Auto-avance del carrusel
  setInterval(function () {
    currentIndex = (currentIndex + 1) % items.length;
    showItem(currentIndex);
  }, 5000);
}

// Productos
function initializeProductCards() {
  const productCards = document.querySelectorAll(".product-card");

  productCards.forEach((card) => {
    card.addEventListener("click", function () {
      const productId = this.getAttribute("data-product");
      showProductModal(productId);
    });
  });
}

function showProductModal(productId) {
  const product = products[productId];
  if (!product) return;

  const modal = document.getElementById("product-modal");
  const modalContent = document.getElementById("modal-content");

  modalContent.innerHTML = `
        <div class="flex flex-col md:flex-row gap-6">
            <div class="flex-1">
                <img src="${product.image}" alt="${
    product.name
  }" class="w-full h-64 md:h-80 object-cover rounded-lg">
            </div>
            <div class="flex-1">
                <h3 class="text-2xl font-bold mb-4">${product.name}</h3>
                <p class="text-green-400 text-3xl font-bold mb-6">$${product.price.toLocaleString()}</p>
                
                <div class="mb-4">
                    <label class="block text-sm font-medium mb-2">Talla:</label>
                    <select id="product-size" class="w-full p-2 bg-gray-700 text-white rounded border border-gray-600">
                        ${product.sizes
                          .map(
                            (size) => `<option value="${size}">${size}</option>`
                          )
                          .join("")}
                    </select>
                </div>
                
                <div class="mb-4">
                    <label class="block text-sm font-medium mb-2">Color:</label>
                    <select id="product-color" class="w-full p-2 bg-gray-700 text-white rounded border border-gray-600">
                        ${product.colors
                          .map(
                            (color) =>
                              `<option value="${color}">${color}</option>`
                          )
                          .join("")}
                    </select>
                </div>
                
                <div class="mb-6">
                    <label class="block text-sm font-medium mb-2">Cantidad:</label>
                    <input type="number" id="product-quantity" min="1" max="${
                      product.stock
                    }" value="1" class="w-full p-2 bg-gray-700 text-white rounded border border-gray-600">
                </div>
                
                <p class="text-sm text-gray-400 mb-4">Stock disponible: ${
                  product.stock
                } unidades</p>
                
                <button id="add-to-cart" class="w-full bg-green-400 hover:bg-green-500 text-black font-bold py-3 px-6 rounded-lg text-lg transition-all transform hover:scale-105">
                    Añadir al Carrito
                </button>
            </div>
        </div>
    `;

  modal.style.display = "block";

  // Event listener para añadir al carrito
  document.getElementById("add-to-cart").addEventListener("click", function () {
    const size = document.getElementById("product-size").value;
    const color = document.getElementById("product-color").value;
    const quantity = parseInt(
      document.getElementById("product-quantity").value
    );

    addToCart(productId, size, color, quantity);
    modal.style.display = "none";
  });
}

function initializeModal() {
  const modal = document.getElementById("product-modal");
  const closeBtn = modal.querySelector(".close");

  closeBtn.addEventListener("click", function () {
    modal.style.display = "none";
  });

  window.addEventListener("click", function (e) {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
}

// Carrito de compras
function initializeCart() {
  // Cargar carrito desde localStorage si existe
  const savedCart = localStorage.getItem("rutaUrbanaCart");
  if (savedCart) {
    cart = JSON.parse(savedCart);
    updateCartDisplay();
  }
}

function addToCart(productId, size, color, quantity) {
  const product = products[productId];
  if (!product) return;

  const existingItem = cart.find(
    (item) =>
      item.productId === productId && item.size === size && item.color === color
  );

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      productId,
      name: product.name,
      size,
      color,
      quantity,
      price: product.price,
      image: product.image,
    });
  }

  updateCartDisplay();
  saveCart();
  showNotification("Producto añadido al carrito");
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartDisplay();
  saveCart();
}

function updateCartDisplay() {
  const cartItems = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  const cartCountMobile = document.getElementById("cart-count-mobile");
  const cartTotal = document.getElementById("cart-total");
  const checkoutBtn = document.getElementById("checkout-btn");

  // Actualizar contador
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;
  cartCountMobile.textContent = totalItems;

  // Actualizar lista de items
  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="text-center text-gray-400 py-8">Tu carrito está vacío</p>';
    checkoutBtn.disabled = true;
  } else {
    cartItems.innerHTML = cart
      .map(
        (item, index) => `
            <div class="cart-item">
                <div class="flex items-center space-x-4">
                    <img src="${item.image}" alt="${
          item.name
        }" class="w-16 h-16 object-cover rounded">
                    <div class="flex-1">
                        <h4 class="font-semibold">${item.name}</h4>
                        <p class="text-sm text-gray-400">Talla: ${
                          item.size
                        } | Color: ${item.color}</p>
                        <p class="text-sm text-gray-400">Cantidad: ${
                          item.quantity
                        }</p>
                    </div>
                    <div class="text-right">
                        <p class="font-bold text-green-400">$${(
                          item.price * item.quantity
                        ).toLocaleString()}</p>
                        <button onclick="removeFromCart(${index})" class="text-red-400 hover:text-red-300 text-sm">
                            <i class="fas fa-trash"></i> Eliminar
                        </button>
                    </div>
                </div>
            </div>
        `
      )
      .join("");
    checkoutBtn.disabled = false;
  }

  // Actualizar total
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = `$${total.toLocaleString()}`;
}

function saveCart() {
  localStorage.setItem("rutaUrbanaCart", JSON.stringify(cart));
}

// Checkout
document.getElementById("checkout-btn").addEventListener("click", function () {
  if (cart.length === 0) return;

  showCheckoutForm();
});

function showCheckoutForm() {
  const modal = document.getElementById("product-modal");
  const modalContent = document.getElementById("modal-content");

  modalContent.innerHTML = `
        <h3 class="text-2xl font-bold mb-6">Finalizar Compra</h3>
        <form id="checkout-form" class="space-y-4">
            <div>
                <label class="block text-sm font-medium mb-2">Nombre completo:</label>
                <input type="text" id="customer-name" required class="w-full p-3 bg-gray-700 text-white rounded border border-gray-600">
            </div>
            <div>
                <label class="block text-sm font-medium mb-2">Teléfono:</label>
                <input type="tel" id="customer-phone" required class="w-full p-3 bg-gray-700 text-white rounded border border-gray-600">
            </div>
            <div>
                <label class="block text-sm font-medium mb-2">Dirección:</label>
                <textarea id="customer-address" required rows="3" class="w-full p-3 bg-gray-700 text-white rounded border border-gray-600"></textarea>
            </div>
            <div>
                <label class="block text-sm font-medium mb-2">Método de pago:</label>
                <select id="payment-method" required class="w-full p-3 bg-gray-700 text-white rounded border border-gray-600">
                    <option value="">Seleccionar método de pago</option>
                    <option value="contraentrega">Contraentrega</option>
                    <option value="bancario">Pago bancario</option>
                </select>
            </div>
            <div class="bg-gray-800 p-4 rounded-lg">
                <h4 class="font-semibold mb-2">Resumen del pedido:</h4>
                ${cart
                  .map(
                    (item) => `
                    <div class="flex justify-between text-sm">
                        <span>${item.name} (${item.size}, ${item.color}) x${
                      item.quantity
                    }</span>
                        <span>$${(
                          item.price * item.quantity
                        ).toLocaleString()}</span>
                    </div>
                `
                  )
                  .join("")}
                <div class="border-t border-gray-600 mt-2 pt-2 flex justify-between font-bold">
                    <span>Total:</span>
                    <span class="text-green-400">$${cart
                      .reduce(
                        (sum, item) => sum + item.price * item.quantity,
                        0
                      )
                      .toLocaleString()}</span>
                </div>
            </div>
            <button type="submit" class="w-full bg-green-400 hover:bg-green-500 text-black font-bold py-3 px-6 rounded-lg text-lg transition-all transform hover:scale-105">
                Confirmar Compra
            </button>
        </form>
    `;

  modal.style.display = "block";

  document
    .getElementById("checkout-form")
    .addEventListener("submit", function (e) {
      e.preventDefault();
      processOrder();
    });
}

function processOrder() {
  const name = document.getElementById("customer-name").value;
  const phone = document.getElementById("customer-phone").value;
  const address = document.getElementById("customer-address").value;
  const paymentMethod = document.getElementById("payment-method").value;

  // Simular procesamiento de la orden
  showNotification(
    "¡Pedido confirmado! Te contactaremos pronto para coordinar la entrega."
  );

  // Limpiar carrito
  cart = [];
  updateCartDisplay();
  saveCart();

  // Cerrar modal
  document.getElementById("product-modal").style.display = "none";

  // Volver a la página principal
  showPage("home");
}

// Videojuego
function initializeGame() {
  gameCanvas = document.getElementById("game-canvas");
  gameCtx = gameCanvas.getContext("2d");

  // Configurar canvas
  gameCanvas.width = 300;
  gameCanvas.height = 400;

  // Event listeners para controles
  document.addEventListener("keydown", handleKeyPress);
}

function startGame() {
  if (gameRunning) return;

  gameRunning = true;
  gameScore = 0;
  obstacles = [];
  player = { x: 50, y: 300, width: 30, height: 30, speed: 0, jumping: false };

  gameLoop();
}

function stopGame() {
  gameRunning = false;
}

function handleKeyPress(e) {
  if (!gameRunning) return;

  switch (e.code) {
    case "ArrowUp":
    case "Space":
      e.preventDefault();
      if (!player.jumping) {
        player.speed = -8;
        player.jumping = true;
      }
      break;
    case "ArrowLeft":
      e.preventDefault();
      player.x = Math.max(0, player.x - 10);
      break;
    case "ArrowRight":
      e.preventDefault();
      player.x = Math.min(gameCanvas.width - player.width, player.x + 10);
      break;
  }
}

function gameLoop() {
  if (!gameRunning) return;

  update();
  draw();
  requestAnimationFrame(gameLoop);
}

function update() {
  // Actualizar jugador
  player.y += player.speed;
  player.speed += 0.5; // Gravedad

  // Limitar al suelo
  if (player.y > 300) {
    player.y = 300;
    player.speed = 0;
    player.jumping = false;
  }

  // Generar obstáculos
  if (Math.random() < 0.02) {
    obstacles.push({
      x: gameCanvas.width,
      y: 320,
      width: 20,
      height: 80,
      speed: gameSpeed,
    });
  }

  // Actualizar obstáculos
  obstacles.forEach((obstacle, index) => {
    obstacle.x -= obstacle.speed;

    // Eliminar obstáculos fuera de pantalla
    if (obstacle.x + obstacle.width < 0) {
      obstacles.splice(index, 1);
      gameScore += 10;
      document.getElementById("score").textContent = gameScore;
    }

    // Detectar colisión
    if (
      player.x < obstacle.x + obstacle.width &&
      player.x + player.width > obstacle.x &&
      player.y < obstacle.y + obstacle.height &&
      player.y + player.height > obstacle.y
    ) {
      // Game over
      gameRunning = false;
      alert(`¡Game Over! Puntaje: ${gameScore}`);
      return;
    }
  });

  // Aumentar velocidad gradualmente
  gameSpeed += 0.001;
}

function draw() {
  // Limpiar canvas
  gameCtx.fillStyle = "#1a1a1a";
  gameCtx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);

  // Dibujar carretera
  gameCtx.fillStyle = "#333";
  gameCtx.fillRect(0, 320, gameCanvas.width, 80);

  // Dibujar líneas de la carretera
  gameCtx.strokeStyle = "#fff";
  gameCtx.lineWidth = 2;
  for (let i = 0; i < gameCanvas.width; i += 40) {
    gameCtx.beginPath();
    gameCtx.moveTo(i, 360);
    gameCtx.lineTo(i + 20, 360);
    gameCtx.stroke();
  }

  // Dibujar jugador (carrito)
  gameCtx.fillStyle = "#00ff88";
  gameCtx.fillRect(player.x, player.y, player.width, player.height);

  // Dibujar obstáculos
  gameCtx.fillStyle = "#ff4444";
  obstacles.forEach((obstacle) => {
    gameCtx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
  });
}

// Notificaciones
function showNotification(message) {
  const notification = document.createElement("div");
  notification.className =
    "fixed top-4 right-4 bg-green-400 text-black font-bold py-3 px-6 rounded-lg shadow-lg z-50 transform transition-all duration-300";
  notification.textContent = message;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.transform = "translateX(100%)";
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Responsive
window.addEventListener("resize", function () {
  const gameContainer = document.getElementById("game-container");
  if (window.innerWidth <= 768) {
    gameContainer.style.display = "none";
    if (gameRunning) {
      stopGame();
    }
  } else if (currentPage === "home") {
    gameContainer.style.display = "block";
    if (!gameRunning) {
      startGame();
    }
  }
});
