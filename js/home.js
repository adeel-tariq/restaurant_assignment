document.addEventListener('DOMContentLoaded', function () {
    // --- SMOOTH SCROLL ---
    const scrollLinks = { 'nav-book': '#reservation', 'hero-book-btn': '#reservation' };
    for (const [id, target] of Object.entries(scrollLinks)) {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', e => {
            e.preventDefault();
            document.querySelector(target).scrollIntoView({ behavior: 'smooth' });
        });
    }

    // --- MENU TABS LOGIC ---
    const menuData = {
        breakfast: [
            { name: 'Chicken Burger', price: '$115', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_1.png' }, { name: 'Pancakes', price: '$90', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_2.png' },
            { name: 'Omelette', price: '$95', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_3.png' }, { name: 'Waffles', price: '$105', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_4.png' },
            { name: 'French Toast', price: '$110', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_5.png' }, { name: 'Avocado Toast', price: '$125', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_6.png' },
            { name: 'Fruit Bowl', price: '$85', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_7.png' }, { name: 'Smoothie', price: '$75', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_8.png' },
        ],
        lunch: [
            { name: 'Pasta Carbonara', price: '$150', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_1.png' }, { name: 'Caesar Salad', price: '$120', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_2.png' },
            { name: 'Club Sandwich', price: '$140', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_3.png' }, { name: 'Veggie Wrap', price: '$130', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_4.png' },
            { name: 'Margherita Pizza', price: '$160', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_5.png' }, { name: 'Soup of the Day', price: '$100', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_6.png' },
            { name: 'Grilled Cheese', price: '$115', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_7.png' }, { name: 'Tuna Sandwich', price: '$135', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_8.png' },
        ],
        dinner: [
            { name: 'Steak Frites', price: '$250', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_1.png' }, { name: 'Grilled Salmon', price: '$210', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_2.png' },
            { name: 'Filet Mignon', price: '$300', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_3.png' }, { name: 'Risotto', price: '$220', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_4.png' },
            { name: 'Lobster Bisque', price: '$280', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_5.png' }, { name: 'Roast Chicken', price: '$190', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_6.png' },
            { name: 'Lamb Chops', price: '$270', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_7.png' }, { name: 'Duck Confit', price: '$260', desc: 'Ipsum ipsum clita erat amet dolor justo diam', img: 'assets/menu/menu_8.png' },
        ]
    };
    const menuContainer = document.getElementById('menu-container');
    const menuTabs = document.querySelectorAll('.menu-tab');

    const renderMenu = (category) => {
        menuContainer.innerHTML = '';
        menuData[category].forEach(item => {
            menuContainer.innerHTML += `
                        <div class="menu-item-card">
                            <div class="img-placeholder w-20 h-20 flex-shrink-0 mr-3"><img src="${item.img}" alt="${item.name}" class="w-full h-full object-cover rounded-lg"></div>
                            <div class="menu-item-details">
                                <div class="menu-item-header">
                                    <h5 class="font-bold">${item.name}</h5>
                                    <span>${item.price}</span>
                                </div>
                                <p class="menu-item-description">${item.desc}</p>
                            </div>
                        </div>
                    `;
        });
    };

    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            menuTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderMenu(tab.dataset.target);
        });
    });
    // Initial render
    renderMenu('breakfast');

    // --- RESERVATION FORM ---
    const resForm = document.getElementById('reservationForm');
    resForm.addEventListener('submit', function (e) {
        e.preventDefault();
        let isValid = true;

        // Clear all previous error states
        document.querySelectorAll('.form-input').forEach(input => {
            input.classList.remove('error');
        });
        document.querySelectorAll('.error-message').forEach(error => {
            error.style.display = 'none';
            error.textContent = '';
        });

        // Validation rules
        const validations = [
            {
                id: 'res-name',
                rules: [
                    { check: (val) => val.trim(), message: 'Name is required' },
                    { check: (val) => val.length <= 50, message: 'Name must be 50 characters or less' },
                    { check: (val) => /^[A-Za-z\s\-]+$/.test(val), message: 'Name can only contain letters, spaces, and hyphens' }
                ]
            },
            {
                id: 'res-email',
                rules: [
                    { check: (val) => val.trim(), message: 'Email is required' },
                    { check: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), message: 'Please enter a valid email address' }
                ]
            },
            {
                id: 'res-datetime',
                rules: [
                    { check: (val) => val.trim(), message: 'Date and time is required' },
                    { check: (val) => new Date(val) > new Date(), message: 'Please select a future date and time' }
                ]
            },
            {
                id: 'res-people',
                rules: [
                    { check: (val) => val.trim(), message: 'Number of people is required' }
                ]
            }
        ];

        // Special request validation (optional but with character limit)
        const specialInput = document.getElementById('res-special');
        if (specialInput.value.trim()) {
            if (specialInput.value.length > 250) {
                document.getElementById('res-special-error').textContent = 'Special request must be 250 characters or less';
                document.getElementById('res-special-error').style.display = 'block';
                specialInput.classList.add('error');
                isValid = false;
            }
            if (!/^[A-Za-z\s\-]*$/.test(specialInput.value)) {
                document.getElementById('res-special-error').textContent = 'Special request can only contain letters, spaces, and hyphens';
                document.getElementById('res-special-error').style.display = 'block';
                specialInput.classList.add('error');
                isValid = false;
            }
        }

        // Run validations
        validations.forEach(field => {
            const input = document.getElementById(field.id);
            const errorEl = document.getElementById(`${field.id}-error`);
            
            for (const rule of field.rules) {
                if (!rule.check(input.value)) {
                    errorEl.textContent = rule.message;
                    errorEl.style.display = 'block';
                    input.classList.add('error');
                    isValid = false;
                    break;
                }
            }
        });

        // If all validations pass, show success message
        if (isValid) {
            showSuccessDialog('Booking Confirmed!', 'Your table reservation has been successfully made. We look forward to serving you!');
            resForm.reset();
        }
    });

    // Note: Scroll functionality (scroll to top button and navbar transparency) 
    // is handled by ScrollManager in common.js
});