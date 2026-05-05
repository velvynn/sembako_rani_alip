// ========== GLOBAL FUNCTIONS ==========

// Ambil data keranjang dari localStorage
function getCart() {
    return JSON.parse(localStorage.getItem('sembakoCart')) || [];
}

// Simpan keranjang ke localStorage
function saveCart(cart) {
    localStorage.setItem('sembakoCart', JSON.stringify(cart));
}

// Tambah produk ke keranjang
function addToCart(id, name, spec, price, img) {
    let cart = getCart();
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id, name, spec, price, img, qty: 1 });
    }
    saveCart(cart);
    
    // Tampilkan notifikasi
    alert(`✅ ${name} ditambahkan ke keranjang!`);
    
    updateCartBadge();
}

// Update jumlah item di keranjang (badge)
function updateCartBadge() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const badgeElements = document.querySelectorAll('.cart-badge');
    badgeElements.forEach(badge => {
        if (totalItems > 0) {
            badge.textContent = totalItems;
            badge.style.display = 'inline-block';
        } else {
            badge.style.display = 'none';
        }
    });
}

// Fungsi login
function handleLogin() {
    const email = document.getElementById('loginEmail')?.value;
    const pass = document.getElementById('loginPass')?.value;
    if (!email || !pass) {
        alert('Email dan password harus diisi!');
        return;
    }
    window.location.href = 'beranda.html';
}

// ========== FUNGSI UNTUK HALAMAN KERANJANG ==========
function loadCartPage() {
    let cartData = getCart();
    const container = document.getElementById('cartItems');
    const totalDisplay = document.getElementById('totalDisplay');
    
    if (!container) return;
    
    if (cartData.length === 0) {
        container.innerHTML = '<div style="text-align:center;padding:40px">🛒 Keranjang kosong.<br><a href="produk.html" style="color:#2F7336;">Belanja sekarang</a></div>';
        if (totalDisplay) totalDisplay.innerHTML = '';
        return;
    }
    
    let html = '<div style="margin-bottom:20px;"><strong>Item</strong> / <strong>Kuantitas</strong></div>';
    let subtotal = 0;
    
    cartData.forEach((item, idx) => {
        const totalItem = item.price * item.qty;
        subtotal += totalItem;
        html += `
            <div class="item-row">
                <div class="item-detail">
                    <b>${item.name}</b><br>
                    <span style="font-size:12px;">${item.spec || ''}</span><br>
                    Rp.${item.price.toLocaleString()}
                </div>
                <div class="item-qty">
                    <button class="qty-btn" onclick="updateQty(${idx}, -1)">-</button>
                    <span style="min-width:28px;text-align:center">${item.qty}</span>
                    <button class="qty-btn" onclick="updateQty(${idx}, 1)">+</button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
    const ongkir = 10000;
    const total = subtotal + ongkir;
    
    if (totalDisplay) {
        totalDisplay.innerHTML = `
            <div>Subtotal: Rp.${subtotal.toLocaleString()}</div>
            <div>Ongkir: Rp.${ongkir.toLocaleString()}</div>
            <hr style="margin:10px 0">
            <div><strong>Total: Rp.${total.toLocaleString()}</strong></div>
        `;
    }
    
    saveCart(cartData);
}

// Update quantity di keranjang
function updateQty(index, delta) {
    let cartData = getCart();
    if (cartData[index].qty + delta <= 0) {
        cartData.splice(index, 1);
    } else {
        cartData[index].qty += delta;
    }
    saveCart(cartData);
    loadCartPage();
    updateCartBadge();
}

// Navigasi ke checkout
function toCheckout() {
    const cart = getCart();
    if (cart.length === 0) {
        alert('Keranjang kosong!');
        return;
    }
    window.location.href = 'checkout.html';
}

// ========== FUNGSI UNTUK HALAMAN PESANAN ==========
function renderOrders() {
    const orders = JSON.parse(localStorage.getItem('sembakoOrders')) || [];
    const tbody = document.getElementById('orderBody');
    
    if (!tbody) return;
    
    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:40px;">Belum ada pesanan</td></tr>';
        return;
    }
    
    tbody.innerHTML = '';
    orders.forEach((order, idx) => {
        const row = tbody.insertRow();
        row.insertCell(0).innerHTML = `<strong>${order.nama}</strong><br><small>${order.detail || ''}</small>`;
        row.insertCell(1).innerText = order.tanggal;
        row.insertCell(2).innerHTML = `<span style="background:#2F7336; color:white; padding:4px 12px; border-radius:20px; font-size:12px;">${order.status}</span>`;
        row.insertCell(3).innerText = `Rp.${order.total.toLocaleString()}`;
        const btnCell = row.insertCell(4);
        const btn = document.createElement('button');
        btn.innerText = 'Detail';
        btn.className = 'btn-detail';
        btn.onclick = () => alert(`📦 ${order.nama}\n📝 ${order.detail || '-'}\n🔢 Jumlah: ${order.qty || 1}\n💰 Rp.${order.total.toLocaleString()}\n📅 ${order.tanggal}\n🚚 Status: ${order.status}`);
        btnCell.appendChild(btn);
    });
}

// ========== FUNGSI UMUM ==========
// Set active menu berdasarkan halaman
function setActiveMenu() {
    const currentPage = window.location.pathname.split('/').pop();
    const menuLinks = document.querySelectorAll('.nav-menu a');
    menuLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else if ((currentPage === '' || currentPage === 'beranda.html') && href === 'beranda.html') {
            link.classList.add('active');
        } else if (currentPage === 'index.html' && href === 'beranda.html') {
            // do nothing for login page
        }
    });
}

// Event listener untuk kontak di navbar
function initContactListener() {
    const kontakLink = document.getElementById('kontakNav');
    if (kontakLink) {
        kontakLink.addEventListener('click', (e) => {
            e.preventDefault();
            alert('📞 Hubungi Kami:\nTelepon/WA: 0812-8888-1234\nEmail: cs@sembakorani.com\nInstagram: @sembakorani\nTikTok: @sembakorani\n🕒 Senin-Minggu: 08.00 - 20.00');
        });
    }
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    setActiveMenu();
    initContactListener();
    updateCartBadge();
    
    // Deteksi halaman dan jalankan fungsi yang sesuai
    const path = window.location.pathname;
    
    if (path.includes('keranjang.html')) {
        loadCartPage();
    }
    
    if (path.includes('pesanan.html')) {
        renderOrders();
    }
});

// Export functions ke global
window.addToCart = addToCart;
window.updateQty = updateQty;
window.toCheckout = toCheckout;
window.handleLogin = handleLogin;// ========== GLOBAL FUNCTIONS ==========

// Ambil data keranjang dari localStorage
function getCart() {
    return JSON.parse(localStorage.getItem('sembakoCart')) || [];
}

// Simpan keranjang ke localStorage
function saveCart(cart) {
    localStorage.setItem('sembakoCart', JSON.stringify(cart));
}

// Tambah produk ke keranjang
function addToCart(id, name, spec, price, img) {
    let cart = getCart();
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id, name, spec, price, img, qty: 1 });
    }
    saveCart(cart);
    
    // Tampilkan notifikasi
    alert(`✅ ${name} ditambahkan ke keranjang!`);
    
    updateCartBadge();
}

// Update jumlah item di keranjang (badge)
function updateCartBadge() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const badgeElements = document.querySelectorAll('.cart-badge');
    badgeElements.forEach(badge => {
        if (totalItems > 0) {
            badge.textContent = totalItems;
            badge.style.display = 'inline-block';
        } else {
            badge.style.display = 'none';
        }
    });
}

// Fungsi login
function handleLogin() {
    const email = document.getElementById('loginEmail')?.value;
    const pass = document.getElementById('loginPass')?.value;
    if (!email || !pass) {
        alert('Email dan password harus diisi!');
        return;
    }
    window.location.href = 'beranda.html';
}

// ========== FUNGSI UNTUK HALAMAN KERANJANG ==========
function loadCartPage() {
    let cartData = getCart();
    const container = document.getElementById('cartItems');
    const totalDisplay = document.getElementById('totalDisplay');
    
    if (!container) return;
    
    if (cartData.length === 0) {
        container.innerHTML = '<div style="text-align:center;padding:40px">🛒 Keranjang kosong.<br><a href="produk.html" style="color:#2F7336;">Belanja sekarang</a></div>';
        if (totalDisplay) totalDisplay.innerHTML = '';
        return;
    }
    
    let html = '<div style="margin-bottom:20px;"><strong>Item</strong> / <strong>Kuantitas</strong></div>';
    let subtotal = 0;
    
    cartData.forEach((item, idx) => {
        const totalItem = item.price * item.qty;
        subtotal += totalItem;
        html += `
            <div class="item-row">
                <div class="item-detail">
                    <b>${item.name}</b><br>
                    <span style="font-size:12px;">${item.spec || ''}</span><br>
                    Rp.${item.price.toLocaleString()}
                </div>
                <div class="item-qty">
                    <button class="qty-btn" onclick="updateQty(${idx}, -1)">-</button>
                    <span style="min-width:28px;text-align:center">${item.qty}</span>
                    <button class="qty-btn" onclick="updateQty(${idx}, 1)">+</button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
    const ongkir = 10000;
    const total = subtotal + ongkir;
    
    if (totalDisplay) {
        totalDisplay.innerHTML = `
            <div>Subtotal: Rp.${subtotal.toLocaleString()}</div>
            <div>Ongkir: Rp.${ongkir.toLocaleString()}</div>
            <hr style="margin:10px 0">
            <div><strong>Total: Rp.${total.toLocaleString()}</strong></div>
        `;
    }
    
    saveCart(cartData);
}

// Update quantity di keranjang
function updateQty(index, delta) {
    let cartData = getCart();
    if (cartData[index].qty + delta <= 0) {
        cartData.splice(index, 1);
    } else {
        cartData[index].qty += delta;
    }
    saveCart(cartData);
    loadCartPage();
    updateCartBadge();
}

// Navigasi ke checkout
function toCheckout() {
    const cart = getCart();
    if (cart.length === 0) {
        alert('Keranjang kosong!');
        return;
    }
    window.location.href = 'checkout.html';
}

// ========== FUNGSI UNTUK HALAMAN PESANAN ==========
function renderOrders() {
    const orders = JSON.parse(localStorage.getItem('sembakoOrders')) || [];
    const tbody = document.getElementById('orderBody');
    
    if (!tbody) return;
    
    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:40px;">Belum ada pesanan</td></tr>';
        return;
    }
    
    tbody.innerHTML = '';
    orders.forEach((order, idx) => {
        const row = tbody.insertRow();
        row.insertCell(0).innerHTML = `<strong>${order.nama}</strong><br><small>${order.detail || ''}</small>`;
        row.insertCell(1).innerText = order.tanggal;
        row.insertCell(2).innerHTML = `<span style="background:#2F7336; color:white; padding:4px 12px; border-radius:20px; font-size:12px;">${order.status}</span>`;
        row.insertCell(3).innerText = `Rp.${order.total.toLocaleString()}`;
        const btnCell = row.insertCell(4);
        const btn = document.createElement('button');
        btn.innerText = 'Detail';
        btn.className = 'btn-detail';
        btn.onclick = () => alert(`📦 ${order.nama}\n📝 ${order.detail || '-'}\n🔢 Jumlah: ${order.qty || 1}\n💰 Rp.${order.total.toLocaleString()}\n📅 ${order.tanggal}\n🚚 Status: ${order.status}`);
        btnCell.appendChild(btn);
    });
}

// ========== FUNGSI UMUM ==========
// Set active menu berdasarkan halaman
function setActiveMenu() {
    const currentPage = window.location.pathname.split('/').pop();
    const menuLinks = document.querySelectorAll('.nav-menu a');
    menuLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else if ((currentPage === '' || currentPage === 'beranda.html') && href === 'beranda.html') {
            link.classList.add('active');
        } else if (currentPage === 'index.html' && href === 'beranda.html') {
            // do nothing for login page
        }
    });
}

// Event listener untuk kontak di navbar
function initContactListener() {
    const kontakLink = document.getElementById('kontakNav');
    if (kontakLink) {
        kontakLink.addEventListener('click', (e) => {
            e.preventDefault();
            alert('📞 Hubungi Kami:\nTelepon/WA: 0812-8888-1234\nEmail: cs@sembakorani.com\nInstagram: @sembakorani\nTikTok: @sembakorani\n🕒 Senin-Minggu: 08.00 - 20.00');
        });
    }
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    setActiveMenu();
    initContactListener();
    updateCartBadge();
    
    // Deteksi halaman dan jalankan fungsi yang sesuai
    const path = window.location.pathname;
    
    if (path.includes('keranjang.html')) {
        loadCartPage();
    }
    
    if (path.includes('pesanan.html')) {
        renderOrders();
    }
});

// Export functions ke global
window.addToCart = addToCart;
window.updateQty = updateQty;
window.toCheckout = toCheckout;
window.handleLogin = handleLogin;