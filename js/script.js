// Koszyk
let cart = [];
let cartCount = 0;

// Inicjalizacja
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    
    // Smooth scroll dla linków
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Dodawanie do koszyka
function addToCart(productName, price) {
    cart.push({
        name: productName,
        price: price,
        quantity: 1
    });
    
    cartCount++;
    updateCartCount();
    
    // Animacja przycisku koszyka
    const cartBtn = document.getElementById('cartBtn');
    cartBtn.classList.add('cart-added');
    setTimeout(() => {
        cartBtn.classList.remove('cart-added');
    }, 300);
    
    // Powiadomienie
    showNotification(`${productName} dodany do koszyka!`);
    
    console.log('Koszyk:', cart);
}

// Aktualizacja licznika koszyka
function updateCartCount() {
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
        
        if (cartCount > 0) {
            cartCountElement.style.display = 'block';
        } else {
            cartCountElement.style.display = 'none';
        }
    }
}

// Scrollowanie produktów (dla strzałek)
function scrollProducts(section, direction) {
    const gridId = section === 'women' ? 'women-products' : 'men-products';
    const grid = document.getElementById(gridId);
    const scrollAmount = 320; // szerokość karty + gap
    
    grid.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
    });
}

// Newsletter
function subscribeNewsletter() {
    const emailInput = document.getElementById('newsletterEmail');
    const email = emailInput.value;
    
    if (email && validateEmail(email)) {
        showNotification('Dziękujemy za zapisanie się do newslettera!');
        emailInput.value = '';
    } else {
        showNotification('Proszę podać poprawny adres email.', 'error');
    }
}

// Walidacja email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// System powiadomień
function showNotification(message, type = 'success') {
    // Usuń poprzednie powiadomienie jeśli istnieje
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style dla powiadomienia
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: ${type === 'success' ? '#333' : '#e74c3c'};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        font-size: 14px;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // Automatyczne usunięcie po 3 sekundach
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Dodaj style dla animacji powiadomień
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Obsługa przycisków w nagłówku
document.getElementById('searchBtn')?.addEventListener('click', function() {
    showNotification('Funkcja wyszukiwania będzie wkrótce dostępna!');
});

document.getElementById('accountBtn')?.addEventListener('click', function() {
    showNotification('Funkcja konta użytkownika będzie wkrótce dostępna!');
});

document.getElementById('cartBtn')?.addEventListener('click', function() {
    if (cartCount > 0) {
        showCartModal();
    } else {
        showNotification('Twój koszyk jest pusty');
    }
});

// Modal koszyka
function showCartModal() {
    // Usuń istniejący modal jeśli jest
    const existingModal = document.querySelector('.cart-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    const modal = document.createElement('div');
    modal.className = 'cart-modal';
    
    let cartHTML = `
        <div class="cart-modal-content">
            <div class="cart-modal-header">
                <h2>Twój koszyk (${cartCount} przedmiot${cartCount > 1 ? 'y' : ''})</h2>
                <button onclick="closeCartModal()" class="close-btn">✕</button>
            </div>
            <div class="cart-items">
    `;
    
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        cartHTML += `
            <div class="cart-item">
                <span class="item-name">${item.name}</span>
                <span class="item-price">${item.price.toFixed(2)} zł</span>
                <button onclick="removeFromCart(${index})" class="remove-btn">Usuń</button>
            </div>
        `;
    });
    
    cartHTML += `
            </div>
            <div class="cart-footer">
                <div class="cart-total">
                    <span>Razem:</span>
                    <span class="total-price">${total.toFixed(2)} zł</span>
                </div>
                <button onclick="checkout()" class="checkout-btn">Przejdź do kasy</button>
            </div>
        </div>
    `;
    
    modal.innerHTML = cartHTML;
    
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10001;
        animation: fadeIn 0.3s ease;
    `;
    
    document.body.appendChild(modal);
    
    // Dodaj style dla modala
    addCartModalStyles();
}

function closeCartModal() {
    const modal = document.querySelector('.cart-modal');
    if (modal) {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    cartCount--;
    updateCartCount();
    
    if (cartCount === 0) {
        closeCartModal();
        showNotification('Koszyk jest pusty');
    } else {
        showCartModal();
    }
}

function checkout() {
    closeCartModal();
    showNotification('Funkcja zakupu będzie wkrótce dostępna!');
}

function addCartModalStyles() {
    if (document.getElementById('cart-modal-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'cart-modal-styles';
    style.textContent = `
        .cart-modal-content {
            background: white;
            border-radius: 16px;
            padding: 30px;
            max-width: 500px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        }
        
        .cart-modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 25px;
            padding-bottom: 15px;
            border-bottom: 1px solid #eee;
        }
        
        .cart-modal-header h2 {
            font-size: 22px;
            font-weight: 400;
        }
        
        .close-btn {
            background: none;
            border: none;
            font-size: 28px;
            cursor: pointer;
            color: #999;
            transition: color 0.3s;
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .close-btn:hover {
            color: #333;
        }
        
        .cart-items {
            margin-bottom: 25px;
        }
        
        .cart-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 15px 0;
            border-bottom: 1px solid #f5f5f5;
        }
        
        .item-name {
            flex: 1;
            font-size: 14px;
        }
        
        .item-price {
            font-weight: 500;
            margin: 0 15px;
        }
        
        .remove-btn {
            background: none;
            border: 1px solid #ddd;
            padding: 5px 12px;
            border-radius: 15px;
            cursor: pointer;
            font-size: 12px;
            transition: all 0.3s;
        }
        
        .remove-btn:hover {
            background: #f5f5f5;
            border-color: #999;
        }
        
        .cart-footer {
            border-top: 2px solid #eee;
            padding-top: 20px;
        }
        
        .cart-total {
            display: flex;
            justify-content: space-between;
            font-size: 18px;
            font-weight: 500;
            margin-bottom: 20px;
        }
        
        .total-price {
            font-size: 22px;
            color: #333;
        }
        
        .checkout-btn {
            width: 100%;
            padding: 14px;
            background: #333;
            color: white;
            border: none;
            border-radius: 25px;
            cursor: pointer;
            font-size: 15px;
            font-weight: 500;
            transition: all 0.3s;
        }
        
        .checkout-btn:hover {
            background: #000;
            transform: translateY(-1px);
        }
        
        @keyframes fadeOut {
            from {
                opacity: 1;
            }
            to {
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Zamykanie modala po kliknięciu poza nim
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('cart-modal')) {
        closeCartModal();
    }
});

// Przycisk "Zobacz Kolekcję"
document.querySelector('.cta-button')?.addEventListener('click', function() {
    const productsSection = document.querySelector('.products');
    if (productsSection) {
        productsSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
});

console.log('🎨 Lumière Beauty - Strona załadowana pomyślnie!');
