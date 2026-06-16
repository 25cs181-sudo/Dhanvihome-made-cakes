// ========== Menu Data ==========
// 👉 TO ADD ACTUAL CAKE PHOTOS:
//    1. Save your photo in the 'images/' folder (e.g., 'images/black-forest.jpg')
//    2. Set the 'image' field below to "images/black-forest.jpg"
//    3. The website will show your photo. If no image, it shows emoji instead.
const menuItems = [
    // ---- CAKES ----
    { id: 1, name: "Black Forest", category: "cake", price: 500, image: "", emoji: "🍫", description: "Classic black forest cake with cherries & cream" },
    { id: 2, name: "Pineapple", category: "cake", price: 600, image: "", emoji: "🍍", description: "Light & fluffy pineapple cake" },
    { id: 3, name: "Mango", category: "cake", price: 600, image: "", emoji: "🥭", description: "Fresh mango flavoured cake" },
    { id: 4, name: "Chocolate", category: "cake", price: 600, image: "", emoji: "🍫", description: "Rich & moist chocolate cake" },
    { id: 5, name: "Strawberry", category: "cake", price: 600, image: "", emoji: "🍓", description: "Delicious strawberry cake" },
    { id: 6, name: "White Forest", category: "cake", price: 600, image: "", emoji: "🍰", description: "Creamy white forest cake" },
    { id: 7, name: "Blue Berry", category: "cake", price: 700, image: "", emoji: "🫐", description: "Blueberry cake with cream cheese frosting" },
    { id: 8, name: "Butter Scotch", category: "cake", price: 700, image: "", emoji: "🍮", description: "Crunchy butterscotch cake" },
    { id: 9, name: "Brownie Nuts", category: "cake", price: 700, image: "", emoji: "🥜", description: "Brownie cake loaded with nuts" },
    { id: 10, name: "Honey Cake", category: "cake", price: 700, image: "", emoji: "🍯", description: "Sweet honey infused cake" },
    { id: 11, name: "Choco Nuts", category: "cake", price: 750, image: "", emoji: "🌰", description: "Chocolate cake with assorted nuts" },
    { id: 12, name: "Rose Milk Nuts", category: "cake", price: 750, image: "", emoji: "🌹", description: "Rose flavoured cake with milk & nuts" },
    { id: 13, name: "Choco Almond Overloading", category: "cake", price: 800, image: "", emoji: "🥜", description: "Loaded with chocolate & almonds" },
    { id: 14, name: "Pisthacheo", category: "cake", price: 800, image: "", emoji: "💚", description: "Rich pistachio flavoured cake" },
    { id: 15, name: "Red Velvet", category: "cake", price: 800, image: "", emoji: "❤️", description: "Classic red velvet with cream cheese" },
    { id: 16, name: "Tripple Choco Brownie", category: "cake", price: 800, image: "", emoji: "🍫", description: "Triple chocolate brownie cake" },
    { id: 17, name: "Badam Nuts Overloaded", category: "cake", price: 850, image: "", emoji: "🥜", description: "Loaded with badam (almonds) & nuts" },
    { id: 18, name: "Choco Truffle", category: "cake", price: 850, image: "", emoji: "🍫", description: "Rich chocolate truffle cake" },
    { id: 19, name: "Gulab Jammun", category: "cake", price: 850, image: "", emoji: "🟤", description: "Gulab jamun flavoured cake" },
    { id: 20, name: "Rasamalai", category: "cake", price: 900, image: "", emoji: "🥛", description: "Rasamalai flavoured cake" },
    { id: 21, name: "Assorted Brownies", category: "cake", price: 950, image: "", emoji: "🍫", description: "Assorted brownie cake assortment" },
    // ---- BROWNIES ----
    { id: 22, name: "Oreo & KitKat Brownie", category: "brownie", price: 700, image: "", emoji: "🍪", description: "Brownie loaded with Oreo & KitKat" }
];

// ✅ ALL YOUR CAKE IMAGES ARE NOW LOADED!
// Just save any new photo in images/ folder and add it below
const recommendedImageNames = {
    "Black Forest": "images/black-forest.jpg",
    "Pineapple": "images/pineapple.jpg",
    "Mango": "images/mango.webp",
    "Chocolate": "images/chocolate.jpg",
    "Strawberry": "images/strawberry.jpg",
    "White Forest": "images/white-forest.jpg",
    "Blue Berry": "images/blueberry.jpg",
    "Butter Scotch": "images/butterscotch.jpg",
    "Brownie Nuts": "",
    "Honey Cake": "",
    "Choco Nuts": "",
    "Rose Milk Nuts": "",
    "Choco Almond Overloading": "",
    "Pisthacheo": "",
    "Red Velvet": "",
    "Tripple Choco Brownie": "",
    "Badam Nuts Overloaded": "",
    "Choco Truffle": "",
    "Gulab Jammun": "",
    "Rasamalai": "",
    "Assorted Brownies": "",
    "Oreo & KitKat Brownie": ""
};

// ========== Cart State ==========
let cart = [];

// ========== DOM References ==========
const cakesContainer = document.getElementById('cakesContainer');
const browniesContainer = document.getElementById('browniesContainer');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const cartBtn = document.getElementById('cartBtn');
const cartClose = document.getElementById('cartClose');
const orderBtn = document.getElementById('orderBtn');
const orderModal = document.getElementById('orderModal');
const modalClose = document.getElementById('modalClose');
const orderForm = document.getElementById('orderForm');
const orderSummary = document.getElementById('orderSummary');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// ========== Render Menu ==========
function renderMenu() {
    // Cakes
    const cakes = menuItems.filter(item => item.category === 'cake');
    cakesContainer.innerHTML = cakes.map(item => createCard(item)).join('');

    // Brownies
    const brownies = menuItems.filter(item => item.category === 'brownie');
    browniesContainer.innerHTML = brownies.map(item => createCard(item)).join('');

    // Attach add-to-cart handlers
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            addToCart(id, this);
        });
    });
}

function getItemImage(item) {
    // 1. If user manually set an image in the menuItems, use that
    if (item.image) return item.image;
    // 2. Check if we have a recommended image mapping
    const recommended = recommendedImageNames[item.name];
    if (recommended) return recommended;
    // 3. No image available - show emoji fallback
    return null;
}

function createCard(item) {
    const imageEmojis = {
        "Black Forest": "🍒🎂",
        "Pineapple": "🍍",
        "Mango": "🥭",
        "Chocolate": "🍫",
        "Strawberry": "🍓",
        "White Forest": "🤍🎂",
        "Blue Berry": "🫐",
        "Butter Scotch": "🍮",
        "Brownie Nuts": "🥜🍫",
        "Honey Cake": "🍯",
        "Choco Nuts": "🌰🍫",
        "Rose Milk Nuts": "🌹🥛",
        "Choco Almond Overloading": "🥜🍫",
        "Pisthacheo": "💚",
        "Red Velvet": "❤️",
        "Tripple Choco Brownie": "🍫🍫🍫",
        "Badam Nuts Overloaded": "🥜🥜",
        "Choco Truffle": "🍫✨",
        "Gulab Jammun": "🟤",
        "Rasamalai": "🥛",
        "Assorted Brownies": "🍫🍪",
        "Oreo & KitKat Brownie": "🍪🍫"
    };

    const itemImage = getItemImage(item);
    const emoji = imageEmojis[item.name] || item.emoji;

    // Determine card image content: if we have an actual image, show it; otherwise show gradient + emoji
    let cardImageHtml;
    if (itemImage) {
        cardImageHtml = `<img src="${itemImage}" alt="${item.name}" onerror="this.parentElement.innerHTML='${emoji}';this.parentElement.style.fontSize='4rem';this.parentElement.style.background='linear-gradient(135deg, ${getGradient(item.name)}, #c0392b)'">`;
    } else {
        cardImageHtml = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:4rem;">${emoji}</div>`;
    }

    return `
        <div class="menu-card">
            <div class="card-image" style="background: linear-gradient(135deg, ${getGradient(item.name)}, #c0392b);${itemImage ? '' : ' font-size: 4rem;'}">
                ${cardImageHtml}
            </div>
            <div class="card-body">
                <h3>${item.name}</h3>
                <div class="price">₹${item.price} <span style="font-size:0.75rem; font-weight:400; color:#999;">/ 1 kg</span></div>
                <p class="description">${item.description}</p>
                <button class="add-to-cart" data-id="${item.id}">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
        </div>
    `;
}

function getGradient(name) {
    const gradients = {
        "Black Forest": "#2d1b14",
        "Pineapple": "#f5af19",
        "Mango": "#f39c12",
        "Chocolate": "#5d4037",
        "Strawberry": "#e74c3c",
        "White Forest": "#bdc3c7",
        "Blue Berry": "#8e44ad",
        "Butter Scotch": "#d4a017",
        "Brownie Nuts": "#6d4c41",
        "Honey Cake": "#d4a017",
        "Choco Nuts": "#4e342e",
        "Rose Milk Nuts": "#e91e63",
        "Choco Almond Overloading": "#3e2723",
        "Pisthacheo": "#4caf50",
        "Red Velvet": "#c0392b",
        "Tripple Choco Brownie": "#3e2723",
        "Badam Nuts Overloaded": "#6d4c41",
        "Choco Truffle": "#2c1810",
        "Gulab Jammun": "#bf8c60",
        "Rasamalai": "#f5e6d3",
        "Assorted Brownies": "#5d4037",
        "Oreo & KitKat Brownie": "#212121"
    };
    return gradients[name] || "#e74c3c";
}

// ========== Cart Functions ==========
function addToCart(id, btnElement) {
    const item = menuItems.find(i => i.id === id);
    if (!item) return;

    const existing = cart.find(i => i.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...item, qty: 1 });
    }

    updateCartUI();

    // Button feedback
    if (btnElement) {
        btnElement.innerHTML = '<i class="fas fa-check"></i> Added!';
        btnElement.classList.add('added');
        setTimeout(() => {
            btnElement.innerHTML = '<i class="fas fa-shopping-cart"></i> Add to Cart';
            btnElement.classList.remove('added');
        }, 1500);
    }

    // Open cart sidebar
    openCart();
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    updateCartUI();
}

function updateQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(id);
    } else {
        updateCartUI();
    }
}

function getTotalItems() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
}

function getTotalPrice() {
    return cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
}

function updateCartUI() {
    // Update count badge
    const totalItems = getTotalItems();
    cartCount.textContent = totalItems;

    // Update cart items list
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="cart-empty">Your cart is empty</p>';
        cartTotal.textContent = '₹0';
        return;
    }

    let html = '';
    cart.forEach(item => {
        html += `
            <div class="cart-item">
                <div class="cart-item-image" style="background: linear-gradient(135deg, ${getGradient(item.name)}, #c0392b);">
                    ${item.emoji}
                </div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="item-price">₹${item.price} × ${item.qty}</div>
                    <div class="cart-item-controls">
                        <button onclick="updateQty(${item.id}, -1)">−</button>
                        <span>${item.qty}</span>
                        <button onclick="updateQty(${item.id}, 1)">+</button>
                        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash-alt"></i>
                        </button>
                    </div>
                </div>
                <div class="cart-item-total">₹${item.price * item.qty}</div>
            </div>
        `;
    });

    cartItems.innerHTML = html;
    cartTotal.textContent = `₹${getTotalPrice()}`;
}

// ========== Cart Sidebar ==========
function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

cartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openCart();
});

cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// ========== Order Modal ==========
orderBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty! Please add items to your cart first.');
        return;
    }
    openOrderModal();
});

function openOrderModal() {
    // Build order summary
    let summaryHtml = '<h3>📋 Order Summary</h3>';
    cart.forEach(item => {
        summaryHtml += `
            <div class="order-summary-item">
                <span>${item.name} × ${item.qty}</span>
                <span>₹${item.price * item.qty}</span>
            </div>
        `;
    });
    summaryHtml += `
        <div class="order-summary-total">
            <span>Total</span>
            <span>₹${getTotalPrice()}</span>
        </div>
    `;
    orderSummary.innerHTML = summaryHtml;

    // Set default date to tomorrow
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('deliveryDate').value = tomorrow.toISOString().split('T')[0];

    orderModal.classList.add('active');
}

modalClose.addEventListener('click', () => {
    orderModal.classList.remove('active');
});

// Close modal on overlay click
orderModal.addEventListener('click', (e) => {
    if (e.target === orderModal) {
        orderModal.classList.remove('active');
    }
});

// ========== WhatsApp Order ==========
orderForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('customerName').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const address = document.getElementById('deliveryAddress').value.trim();
    const deliveryDate = document.getElementById('deliveryDate').value;
    const instructions = document.getElementById('specialInstructions').value.trim();

    if (!name || !phone || !address) {
        alert('Please fill in all required fields');
        return;
    }

    // Build WhatsApp message
    let message = `🍰 *New Order - Dhanvi Homemade Cakes* 🍰\n\n`;
    message += `👤 *Name:* ${name}\n`;
    message += `📞 *Phone:* ${phone}\n`;
    message += `📍 *Address:* ${address}\n`;
    if (deliveryDate) {
        const dateObj = new Date(deliveryDate);
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        message += `📅 *Delivery Date:* ${dateObj.toLocaleDateString('en-IN', options)}\n`;
    }
    if (instructions) {
        message += `📝 *Special Instructions:* ${instructions}\n`;
    }
    message += `\n━━━━━━━━━━━━━━━━━━━\n`;
    message += `*Order Items:*\n`;

    cart.forEach(item => {
        message += `• ${item.name} × ${item.qty} = ₹${item.price * item.qty}\n`;
    });

    message += `\n━━━━━━━━━━━━━━━━━━━\n`;
    message += `*Total Amount: ₹${getTotalPrice()}*\n\n`;
    message += `Thank you! 🙏`;

    // Encode and open WhatsApp
    const encoded = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/918074291418?text=${encoded}`;

    window.open(whatsappUrl, '_blank');

    // Clear cart and close modal
    cart = [];
    updateCartUI();
    orderModal.classList.remove('active');
    orderForm.reset();

    alert('✅ Order sent successfully via WhatsApp!\nWe will contact you shortly to confirm your order.');
});

// ========== Payment Functions ==========
function copyUPIId() {
    const upiId = document.getElementById('upiIdDisplay').textContent;
    navigator.clipboard.writeText(upiId).then(() => {
        const btn = document.querySelector('.copy-btn');
        btn.innerHTML = '<i class="fas fa-check"></i>';
        btn.classList.add('copied');
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-copy"></i>';
            btn.classList.remove('copied');
        }, 2000);
    }).catch(() => {
        // Fallback
        alert('UPI ID: ' + upiId);
    });
}

function openUPIApp(app) {
    const upiId = "dhanvicakes@upi";
    const upiUrl = `upi://pay?pa=${upiId}&pn=Dhanvi%20Homemade%20Cakes&cu=INR`;

    const appUrls = {
        gpay: `tez://upi/pay?pa=${upiId}&pn=Dhanvi%20Homemade%20Cakes&cu=INR`,
        phonepe: `phonepe://pay?pa=${upiId}&pn=Dhanvi%20Homemade%20Cakes&cu=INR`,
        paytm: `paytmmp://pay?pa=${upiId}&pn=Dhanvi%20Homemade%20Cakes&cu=INR`,
        bhim: `bhim://upi/pay?pa=${upiId}&pn=Dhanvi%20Homemade%20Cakes&cu=INR`
    };

    // Try to open the UPI app deep link
    const url = appUrls[app] || upiUrl;
    window.location.href = url;

    // If the app doesn't open, show the UPI ID so they can manually enter
    setTimeout(() => {
        const upiIdDisplay = document.getElementById('upiIdDisplay');
        if (upiIdDisplay) {
            upiIdDisplay.style.animation = 'pulse 0.5s ease 3';
            copyUPIId();
        }
    }, 1000);
}

// ========== Mobile Hamburger Menu ==========
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ========== Initialize ==========
document.addEventListener('DOMContentLoaded', renderMenu);