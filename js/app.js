/**
 * TU CARRETILLA FAVORITA - APP INTERACTION LOGIC
 */

document.addEventListener('DOMContentLoaded', () => {
    // State
    let cart = JSON.parse(localStorage.getItem('carretilla_cart')) || [];
    let selectedCategory = 'todos';
    let searchQuery = '';
    let currentCustomizingProduct = null;
    let customModalQty = 1;
    let userReviews = JSON.parse(localStorage.getItem('carretilla_reviews')) || [];

    // DOM Elements
    const categoryTabsContainer = document.getElementById('category-tabs');
    const menuGrid = document.getElementById('menu-grid');
    const menuSearchInput = document.getElementById('menu-search-input');
    const promosContainer = document.getElementById('promos-container');
    const reviewsContainer = document.getElementById('reviews-container');
    const faqContainer = document.getElementById('faq-container');
    const zoneCalcSelect = document.getElementById('zone-calc-select');
    const calcPriceDisplay = document.getElementById('calc-price-display');
    const calcTimeDisplay = document.getElementById('calc-time-display');

    // Cart Drawer Elements
    const cartDrawer = document.getElementById('cart-drawer');
    const cartDrawerOverlay = document.getElementById('cart-drawer-overlay');
    const openCartBtn = document.getElementById('open-cart-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const floatingCartBtn = document.getElementById('floating-cart-btn');
    const cartBadge = document.getElementById('cart-badge');
    const floatingCartCount = document.getElementById('floating-cart-count');
    const cartItemsList = document.getElementById('cart-items-list');
    const cartZoneSelect = document.getElementById('cart-zone-select');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const cartDeliveryCost = document.getElementById('cart-delivery-cost');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const checkoutWhatsappBtn = document.getElementById('checkout-whatsapp-btn');
    const cartCustomerName = document.getElementById('cart-customer-name');
    const cartCustomerAddress = document.getElementById('cart-customer-address');
    const cartCustomerNotes = document.getElementById('cart-customer-notes');

    // Customization Modal Elements
    const customizeModalOverlay = document.getElementById('customize-modal-overlay');
    const closeCustomizeModal = document.getElementById('close-customize-modal');
    const customModalTitle = document.getElementById('custom-modal-title');
    const customModalPrice = document.getElementById('custom-modal-price');
    const cremasSection = document.getElementById('cremas-selection-section');
    const cremasCheckboxesContainer = document.getElementById('cremas-checkboxes-container');
    const customSpecialNotes = document.getElementById('custom-special-notes');
    const modalQtyMinus = document.getElementById('modal-qty-minus');
    const modalQtyPlus = document.getElementById('modal-qty-plus');
    const modalQtyVal = document.getElementById('modal-qty-val');
    const modalTotalBtnPrice = document.getElementById('modal-total-btn-price');
    const modalAddToCartConfirmBtn = document.getElementById('modal-add-to-cart-confirm-btn');

    // Review Modal Elements
    const reviewModalOverlay = document.getElementById('review-modal-overlay');
    const openReviewModalBtn = document.getElementById('open-review-modal-btn');
    const closeReviewModal = document.getElementById('close-review-modal');
    const newReviewForm = document.getElementById('new-review-form');

    // Other Buttons
    const heroDirectWhatsappBtn = document.getElementById('hero-direct-whatsapp-btn');
    const footerWhatsappBtn = document.getElementById('footer-whatsapp-btn');
    const toastContainer = document.getElementById('toast-container');

    // ==========================================
    // 1. INITIALIZATION & RENDER
    // ==========================================
    function init() {
        renderCategoryTabs();
        renderMenu();
        renderPromos();
        renderReviews();
        renderFAQs();
        populateDeliveryZones();
        checkStoreSchedule();
        updateCartUI();
        startPromoCountdown();
        setupNavbarScroll();
    }

    // Render Categories
    function renderCategoryTabs() {
        categoryTabsContainer.innerHTML = RESTAURANT_DATA.categories.map(cat => `
            <button class="tab-btn ${cat.id === selectedCategory ? 'active' : ''}" data-category="${cat.id}">
                <span>${cat.icon}</span>
                <span>${cat.name}</span>
            </button>
        `).join('');

        categoryTabsContainer.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                selectedCategory = btn.dataset.category;
                categoryTabsContainer.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderMenu();
            });
        });
    }

    // Render Menu Items
    function renderMenu() {
        const filtered = RESTAURANT_DATA.products.filter(item => {
            const matchesCategory = selectedCategory === 'todos' || item.category === selectedCategory;
            const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                  item.description.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });

        if (filtered.length === 0) {
            menuGrid.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">🔍</div>
                    <h3>No encontramos platos con ese nombre</h3>
                    <p>Prueba buscando con otros términos como 'anticuchos', 'salchipapa', 'broaster' o 'picarones'.</p>
                </div>
            `;
            return;
        }

        menuGrid.innerHTML = filtered.map(item => `
            <div class="dish-card">
                <div class="dish-img-box">
                    <img src="${item.image}" alt="${item.name}" class="dish-img" loading="lazy">
                    ${item.tag ? `<span class="dish-tag">${item.tag}</span>` : ''}
                    <div class="dish-rating">
                        <span>⭐ ${item.rating.toFixed(1)}</span>
                        <span style="opacity: 0.7;">(${item.reviewsCount})</span>
                    </div>
                </div>
                <div class="dish-body">
                    <div>
                        <h3 class="dish-name">${item.name}</h3>
                        <p class="dish-desc">${item.description}</p>
                    </div>
                    <div class="dish-footer">
                        <span class="dish-price">${RESTAURANT_DATA.currency} ${item.price.toFixed(2)}</span>
                        <button class="btn btn-primary btn-sm add-dish-btn" data-id="${item.id}">
                            <i class="fa-solid fa-plus"></i> Pedir
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        // Attach click listeners to "Pedir"
        menuGrid.querySelectorAll('.add-dish-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const product = RESTAURANT_DATA.products.find(p => p.id === btn.dataset.id);
                if (product) {
                    openCustomizationModal(product);
                }
            });
        });
    }

    // Render Promos Relampago
    function renderPromos() {
        promosContainer.innerHTML = RESTAURANT_DATA.combosFlash.map(combo => `
            <div class="promo-card">
                <div class="promo-image-box">
                    <img src="${combo.image}" alt="${combo.title}" class="promo-img">
                    <span class="promo-badge-float">${combo.badge}</span>
                    <div class="promo-timer-box">
                        <i class="fa-regular fa-clock"></i>
                        <span class="flash-countdown-timer">03:45:12</span>
                    </div>
                </div>
                <div class="promo-body">
                    <div>
                        <h3 class="promo-title">${combo.title}</h3>
                        <p class="promo-desc">${combo.subtitle}</p>
                    </div>
                    <div class="promo-footer">
                        <div class="price-box">
                            <span class="price-old">${RESTAURANT_DATA.currency} ${combo.originalPrice.toFixed(2)}</span>
                            <span class="price-current">${RESTAURANT_DATA.currency} ${combo.price.toFixed(2)}</span>
                        </div>
                        <button class="btn btn-primary btn-sm add-combo-btn" data-combo-id="${combo.id}">
                            <i class="fa-solid fa-cart-plus"></i> Aprovechar
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        // Attach listeners to combos
        promosContainer.querySelectorAll('.add-combo-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const combo = RESTAURANT_DATA.combosFlash.find(c => c.id === btn.dataset.comboId);
                if (combo) {
                    openCustomizationModal({
                        id: combo.id,
                        name: combo.title,
                        price: combo.price,
                        description: combo.subtitle,
                        includesCremas: true,
                        image: combo.image
                    });
                }
            });
        });
    }

    // Render Reviews (Initial + User Submitted)
    function renderReviews() {
        const allReviews = [...userReviews, ...RESTAURANT_DATA.initialReviews];
        reviewsContainer.innerHTML = allReviews.map(r => `
            <div class="review-card">
                <div class="review-header">
                    <div class="reviewer-meta">
                        <div class="reviewer-avatar">${r.avatar || '👤'}</div>
                        <div>
                            <div class="reviewer-name">${r.name}</div>
                            <div class="review-dish">${r.dish || 'Comensal Feliz'}</div>
                        </div>
                    </div>
                    <div class="stars-rating">${'⭐'.repeat(r.rating || 5)}</div>
                </div>
                <p class="review-body">"${r.comment}"</p>
                <div class="review-date">${r.date || 'Reciente'}</div>
            </div>
        `).join('');
    }

    // Render FAQs
    function renderFAQs() {
        faqContainer.innerHTML = RESTAURANT_DATA.faqs.map((faq, index) => `
            <div class="faq-item ${index === 0 ? 'active' : ''}">
                <div class="faq-question">
                    <span>${faq.q}</span>
                    <i class="fa-solid fa-chevron-down faq-chevron"></i>
                </div>
                <div class="faq-answer">
                    <p>${faq.a}</p>
                </div>
            </div>
        `).join('');

        faqContainer.querySelectorAll('.faq-question').forEach(q => {
            q.addEventListener('click', () => {
                const item = q.parentElement;
                item.classList.toggle('active');
            });
        });
    }

    // Populate Delivery Zones
    function populateDeliveryZones() {
        const optionsHtml = RESTAURANT_DATA.deliveryZones.map(z => `
            <option value="${z.id}" data-price="${z.price}" data-time="${z.time}">
                ${z.name} - ${z.price > 0 ? RESTAURANT_DATA.currency + ' ' + z.price.toFixed(2) : 'GRATIS'}
            </option>
        `).join('');

        zoneCalcSelect.innerHTML = optionsHtml;
        cartZoneSelect.innerHTML = optionsHtml;

        // Calc change
        zoneCalcSelect.addEventListener('change', () => {
            const selected = zoneCalcSelect.selectedOptions[0];
            const price = parseFloat(selected.dataset.price);
            const time = selected.dataset.time;
            calcPriceDisplay.textContent = price > 0 ? `${RESTAURANT_DATA.currency} ${price.toFixed(2)}` : 'GRATIS';
            calcTimeDisplay.textContent = time;
        });

        // Cart zone change
        cartZoneSelect.addEventListener('change', () => {
            updateCartUI();
        });
    }

    // Check Live Schedule
    function checkStoreSchedule() {
        const now = new Date();
        const currentDay = now.getDay(); // 0 = Sunday, 1 = Monday
        const currentHour = now.getHours();
        const currentMin = now.getMinutes();

        const isMonday = RESTAURANT_DATA.schedule.closedDays.includes(currentDay);
        const isOpenTime = (currentHour >= RESTAURANT_DATA.schedule.openHour && currentHour < RESTAURANT_DATA.schedule.closeHour) ||
                           (currentHour === RESTAURANT_DATA.schedule.closeHour && currentMin <= RESTAURANT_DATA.schedule.closeMinute);

        const isOpen = !isMonday && isOpenTime;

        const navStatusBadge = document.getElementById('nav-schedule-badge');
        const navStatusText = document.getElementById('nav-status-text');
        const scheduleDot = document.getElementById('schedule-status-dot');
        const scheduleTitle = document.getElementById('schedule-status-title');
        const scheduleDesc = document.getElementById('schedule-status-desc');

        if (isOpen) {
            navStatusText.textContent = "Abierto Ahora";
            scheduleDot.classList.remove('closed');
            scheduleTitle.innerHTML = "🟢 Abierto Ahora (Atendiendo Pedidos)";
            scheduleDesc.textContent = "Horario de 5:00 PM a 11:30 PM. ¡Pide por WhatsApp ahora mismo!";
        } else {
            navStatusText.textContent = "Cerrado Ahora";
            navStatusBadge.style.color = "#F87171";
            navStatusBadge.style.borderColor = "rgba(239, 68, 68, 0.4)";
            navStatusBadge.style.background = "rgba(239, 68, 68, 0.1)";
            scheduleDot.classList.add('closed');
            scheduleTitle.innerHTML = "🔴 En Preparación / Fuera de Horario";
            scheduleDesc.textContent = "Abrimos a las 5:00 PM. Puedes dejar tu pedido programado por WhatsApp.";
        }
    }

    // Search input listener
    menuSearchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderMenu();
    });

    // ==========================================
    // 2. CUSTOMIZATION MODAL LOGIC
    // ==========================================
    function openCustomizationModal(product) {
        currentCustomizingProduct = product;
        customModalQty = 1;
        modalQtyVal.textContent = customModalQty;
        customSpecialNotes.value = '';

        customModalTitle.textContent = product.name;
        customModalPrice.textContent = `${RESTAURANT_DATA.currency} ${product.price.toFixed(2)}`;
        updateModalPriceButton();

        if (product.includesCremas) {
            cremasSection.style.display = 'block';
            cremasCheckboxesContainer.innerHTML = RESTAURANT_DATA.cremasDisponibles.map(c => `
                <label class="crema-checkbox-label">
                    <span>${c.name}</span>
                    <input type="checkbox" name="modal-cremas" value="${c.name}" ${c.default ? 'checked' : ''}>
                </label>
            `).join('');
        } else {
            cremasSection.style.display = 'none';
        }

        customizeModalOverlay.classList.add('active');
    }

    function closeCustomizationModalFn() {
        customizeModalOverlay.classList.remove('active');
        currentCustomizingProduct = null;
    }

    closeCustomizeModal.addEventListener('click', closeCustomizationModalFn);
    customizeModalOverlay.addEventListener('click', (e) => {
        if (e.target === customizeModalOverlay) closeCustomizationModalFn();
    });

    modalQtyMinus.addEventListener('click', () => {
        if (customModalQty > 1) {
            customModalQty--;
            modalQtyVal.textContent = customModalQty;
            updateModalPriceButton();
        }
    });

    modalQtyPlus.addEventListener('click', () => {
        customModalQty++;
        modalQtyVal.textContent = customModalQty;
        updateModalPriceButton();
    });

    function updateModalPriceButton() {
        if (!currentCustomizingProduct) return;
        const total = currentCustomizingProduct.price * customModalQty;
        modalTotalBtnPrice.textContent = `${RESTAURANT_DATA.currency} ${total.toFixed(2)}`;
    }

    modalAddToCartConfirmBtn.addEventListener('click', () => {
        if (!currentCustomizingProduct) return;

        const selectedCremas = [];
        if (currentCustomizingProduct.includesCremas) {
            const checkboxes = cremasCheckboxesContainer.querySelectorAll('input[type="checkbox"]:checked');
            checkboxes.forEach(cb => selectedCremas.push(cb.value));
        }

        const notes = customSpecialNotes.value.trim();

        // Add to cart
        addToCart({
            id: currentCustomizingProduct.id,
            name: currentCustomizingProduct.name,
            price: currentCustomizingProduct.price,
            quantity: customModalQty,
            cremas: selectedCremas,
            notes: notes
        });

        closeCustomizationModalFn();
        showToast(`¡${currentCustomizingProduct.name} agregado al pedido! 🔥`);
    });

    // ==========================================
    // 3. CART SYSTEM & WHATSAPP GENERATION
    // ==========================================
    function addToCart(item) {
        // Check if an identical item exists (same id, same cremas, same notes)
        const cremasKey = item.cremas.sort().join(',');
        const existingIndex = cart.findIndex(ci => 
            ci.id === item.id && 
            ci.cremas.sort().join(',') === cremasKey && 
            ci.notes === item.notes
        );

        if (existingIndex > -1) {
            cart[existingIndex].quantity += item.quantity;
        } else {
            cart.push(item);
        }

        saveCart();
        updateCartUI();
    }

    function saveCart() {
        localStorage.setItem('carretilla_cart', JSON.stringify(cart));
    }

    function updateCartUI() {
        const totalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
        cartBadge.textContent = totalItemsCount;
        floatingCartCount.textContent = totalItemsCount;

        if (cart.length === 0) {
            cartItemsList.innerHTML = `
                <div class="cart-empty-view">
                    <span style="font-size: 3rem;">🛒</span>
                    <h4>Tu carrito está vacío</h4>
                    <p style="font-size: 0.85rem;">Explora nuestra carta y deleita tu paladar con los mejores sabores callejeros.</p>
                </div>
            `;
            cartSubtotal.textContent = `${RESTAURANT_DATA.currency} 0.00`;
            cartDeliveryCost.textContent = `${RESTAURANT_DATA.currency} 0.00`;
            cartTotalPrice.textContent = `${RESTAURANT_DATA.currency} 0.00`;
            return;
        }

        // Render Cart Items
        cartItemsList.innerHTML = cart.map((item, index) => `
            <div class="cart-item-card">
                <div class="cart-item-main">
                    <span class="cart-item-name">${item.quantity}x ${item.name}</span>
                    <span class="cart-item-price">${RESTAURANT_DATA.currency} ${(item.price * item.quantity).toFixed(2)}</span>
                </div>
                ${item.cremas && item.cremas.length > 0 ? `
                    <div class="cart-item-cremas">
                        <strong>Cremas:</strong> ${item.cremas.join(', ')}
                    </div>
                ` : ''}
                ${item.notes ? `
                    <div class="cart-item-cremas">
                        <strong>Nota:</strong> ${item.notes}
                    </div>
                ` : ''}
                <div class="cart-item-actions">
                    <div class="qty-counter" style="padding: 0.15rem 0.4rem;">
                        <button class="qty-btn cart-qty-minus" data-index="${index}" style="width: 26px; height: 26px;">-</button>
                        <span class="qty-val" style="font-size: 0.85rem;">${item.quantity}</span>
                        <button class="qty-btn cart-qty-plus" data-index="${index}" style="width: 26px; height: 26px;">+</button>
                    </div>
                    <button class="cart-delete-btn" data-index="${index}">
                        <i class="fa-regular fa-trash-can"></i> Quitar
                    </button>
                </div>
            </div>
        `).join('');

        // Attach listeners for cart item actions
        cartItemsList.querySelectorAll('.cart-qty-minus').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset.index);
                if (cart[idx].quantity > 1) {
                    cart[idx].quantity--;
                } else {
                    cart.splice(idx, 1);
                }
                saveCart();
                updateCartUI();
            });
        });

        cartItemsList.querySelectorAll('.cart-qty-plus').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset.index);
                cart[idx].quantity++;
                saveCart();
                updateCartUI();
            });
        });

        cartItemsList.querySelectorAll('.cart-delete-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset.index);
                cart.splice(idx, 1);
                saveCart();
                updateCartUI();
            });
        });

        // Calculate Totals
        const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        const selectedZoneOpt = cartZoneSelect.selectedOptions[0];
        const deliveryFee = selectedZoneOpt ? parseFloat(selectedZoneOpt.dataset.price) : 0;
        const total = subtotal + deliveryFee;

        cartSubtotal.textContent = `${RESTAURANT_DATA.currency} ${subtotal.toFixed(2)}`;
        cartDeliveryCost.textContent = deliveryFee > 0 ? `${RESTAURANT_DATA.currency} ${deliveryFee.toFixed(2)}` : 'GRATIS';
        cartTotalPrice.textContent = `${RESTAURANT_DATA.currency} ${total.toFixed(2)}`;
    }

    // Open/Close Cart Drawer
    function openCart() {
        cartDrawer.classList.add('active');
        cartDrawerOverlay.classList.add('active');
    }

    function closeCart() {
        cartDrawer.classList.remove('active');
        cartDrawerOverlay.classList.remove('active');
    }

    openCartBtn.addEventListener('click', openCart);
    floatingCartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartDrawerOverlay.addEventListener('click', closeCart);

    // Send WhatsApp Order
    checkoutWhatsappBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast("Tu carrito está vacío. ¡Agrega platos ricos!");
            return;
        }

        const name = cartCustomerName.value.trim() || 'Cliente';
        const address = cartCustomerAddress.value.trim() || 'Por coordinar';
        const notes = cartCustomerNotes.value.trim() || 'Sin notas';
        const selectedZone = cartZoneSelect.selectedOptions[0] ? cartZoneSelect.selectedOptions[0].text : 'Zona estándar';
        const deliveryFee = cartZoneSelect.selectedOptions[0] ? parseFloat(cartZoneSelect.selectedOptions[0].dataset.price) : 0;

        const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        const total = subtotal + deliveryFee;

        let message = `🔥 *NUEVO PEDIDO - TU CARRETILLA FAVORITA* 🔥\n`;
        message += `------------------------------------\n`;
        message += `👤 *Cliente:* ${name}\n`;
        message += `📍 *Zona / Entrega:* ${selectedZone}\n`;
        message += `🏠 *Dirección:* ${address}\n`;
        message += `📝 *Observaciones:* ${notes}\n`;
        message += `------------------------------------\n`;
        message += `🍽️ *DETALLE DEL PEDIDO:*\n`;

        cart.forEach(item => {
            message += `• *${item.quantity}x* ${item.name} - ${RESTAURANT_DATA.currency} ${(item.price * item.quantity).toFixed(2)}\n`;
            if (item.cremas && item.cremas.length > 0) {
                message += `   ↳ _Cremas:_ ${item.cremas.join(', ')}\n`;
            }
            if (item.notes) {
                message += `   ↳ _Nota:_ ${item.notes}\n`;
            }
        });

        message += `------------------------------------\n`;
        message += `💵 *Subtotal Platos:* ${RESTAURANT_DATA.currency} ${subtotal.toFixed(2)}\n`;
        message += `🛵 *Delivery:* ${deliveryFee > 0 ? RESTAURANT_DATA.currency + ' ' + deliveryFee.toFixed(2) : 'Retiro / Gratis'}\n`;
        message += `🔥 *TOTAL A PAGAR:* ${RESTAURANT_DATA.currency} ${total.toFixed(2)}\n`;
        message += `------------------------------------\n`;
        message += `¡Hola! Acabo de armar mi pedido en su página web. ¿Me confirman la recepción y tiempo de entrega? Muchas gracias! ✨`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://api.whatsapp.com/send?phone=${RESTAURANT_DATA.whatsappFormatted}&text=${encodedMessage}`;

        window.open(whatsappUrl, '_blank');
    });

    // Direct WhatsApp Buttons
    function openDirectWhatsApp() {
        const text = encodeURIComponent("¡Hola Tu Carretilla Favorita! 🔥 Quiero hacer una consulta y ver las promociones de hoy.");
        window.open(`https://api.whatsapp.com/send?phone=${RESTAURANT_DATA.whatsappFormatted}&text=${text}`, '_blank');
    }

    heroDirectWhatsappBtn.addEventListener('click', openDirectWhatsApp);
    footerWhatsappBtn.addEventListener('click', openDirectWhatsApp);

    // ==========================================
    // 4. REVIEWS SUBMISSION MODAL
    // ==========================================
    openReviewModalBtn.addEventListener('click', () => {
        reviewModalOverlay.classList.add('active');
    });

    closeReviewModal.addEventListener('click', () => {
        reviewModalOverlay.classList.remove('active');
    });

    reviewModalOverlay.addEventListener('click', (e) => {
        if (e.target === reviewModalOverlay) reviewModalOverlay.classList.remove('active');
    });

    newReviewForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('review-input-name').value.trim();
        const dish = document.getElementById('review-input-dish').value.trim();
        const rating = parseInt(document.getElementById('review-input-rating').value);
        const comment = document.getElementById('review-input-comment').value.trim();

        const avatars = ['👨‍💼', '👩‍🎨', '🧔', '👩‍⚕️', '🧑‍🍳', '👩‍💻', '🧑‍🎓'];
        const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];

        const newReview = {
            id: Date.now(),
            name: name,
            dish: dish,
            rating: rating,
            comment: comment,
            date: 'Hace un momento',
            avatar: randomAvatar
        };

        userReviews.unshift(newReview);
        localStorage.setItem('carretilla_reviews', JSON.stringify(userReviews));

        renderReviews();
        newReviewForm.reset();
        reviewModalOverlay.classList.remove('active');
        showToast("¡Gracias por tu reseña! Ya está visible en la web ⭐");
    });

    // ==========================================
    // 5. TOAST NOTIFICATIONS
    // ==========================================
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i class="fa-solid fa-check-circle" style="color: #22C55E;"></i> <span>${message}</span>`;
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(10px)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // ==========================================
    // 6. PROMO COUNTDOWN TIMER
    // ==========================================
    function startPromoCountdown() {
        let totalSeconds = (3 * 3600) + (45 * 60) + 12; // 3h 45m 12s
        setInterval(() => {
            if (totalSeconds > 0) {
                totalSeconds--;
                const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
                const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
                const secs = String(totalSeconds % 60).padStart(2, '0');
                
                document.querySelectorAll('.flash-countdown-timer').forEach(el => {
                    el.textContent = `${hrs}:${mins}:${secs}`;
                });
            }
        }, 1000);
    }

    // ==========================================
    // 7. NAVBAR SCROLL EFFECT
    // ==========================================
    function setupNavbarScroll() {
        const navbar = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Run
    init();
});
