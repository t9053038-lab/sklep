$(document).ready(function() {
    // Sample product data with sizes and prices
    const products = [
        {
            id: 1,
            name: "Versace Eros",
            brand: "Versace",
            description: "Świeży, słodki i bardzo męski. Mięta, jabłko i cytryna na starcie, a później wanilia i tonka. Pełen energii i uwodzicielski.",
            originalPrice: "245 zł / 100 ml",
            image: "fas fa-crown",
            category: "versace",
            sizes: [
                { size: "3 ml", price: "15 zł" },
                { size: "5 ml", price: "20 zł" },
                { size: "10 ml", price: "35 zł" }
            ]
        },
        {
            id: 2,
            name: "Versace Eros Flame",
            brand: "Versace",
            description: "Bardziej ognista i cieplejsza wersja klasyka. Pomarańcza, pieprz i rozgrzewająca wanilia – idealne na wieczór i chłodniejsze dni.",
            originalPrice: "250 zł / 100 ml",
            image: "fas fa-fire",
            category: "versace",
            sizes: [
                { size: "3 ml", price: "15 zł" },
                { size: "5 ml", price: "22 zł" },
                { size: "10 ml", price: "38 zł" }
            ]
        },
        {
            id: 3,
            name: "Lattafa Asad",
            brand: "Lattafa",
            description: "Znany jako „tańszy Dior Sauvage Elixir”. Mocny, korzenny, z tonką i ambrowym tłem. Bardzo trwały i intensywny.",
            originalPrice: "80 zł / 100 ml",
            image: "fas fa-gem",
            category: "lattafa",
            sizes: [
                { size: "3 ml", price: "10 zł" },
                { size: "5 ml", price: "14 zł" },
                { size: "10 ml", price: "25 zł" }
            ]
        },
        {
            id: 4,
            name: "Lattafa Asad Zanzibar",
            brand: "Lattafa",
            description: "Orientalno-słodki miks z cynamonem, kardamonem i lekką wanilią. Egzotyczny i zmysłowy – przyciąga uwagę.",
            originalPrice: "120 zł / 100 ml",
            image: "fas fa-spa",
            category: "lattafa",
            sizes: [
                { size: "3 ml", price: "12 zł" },
                { size: "5 ml", price: "16 zł" },
                { size: "10 ml", price: "28 zł" }
            ]
        },
        {
            id: 5,
            name: "Lattafa His Confession",
            brand: "Lattafa",
            description: "Słodko-drzewny zapach z nutami ambry i owoców. Elegancki, ale jednocześnie z charakterem – idealny na wieczory.",
            originalPrice: "130 zł / 100 ml",
            image: "fas fa-moon",
            category: "lattafa",
            sizes: [
                { size: "3 ml", price: "12 zł" },
                { size: "5 ml", price: "17 zł" },
                { size: "10 ml", price: "30 zł" }
            ]
        },
        {
            id: 6,
            name: "Lattafa Ishq Al Shuyoukh",
            brand: "Lattafa",
            description: "Orientalny, balsamiczny zapach z nutami przypraw i oudu. Bardzo arabski klimat, świetny dla fanów niszowych aromatów.",
            originalPrice: "120 zł / 100 ml",
            image: "fas fa-star",
            category: "lattafa",
            sizes: [
                { size: "3 ml", price: "12 zł" },
                { size: "5 ml", price: "16 zł" },
                { size: "10 ml", price: "28 zł" }
            ]
        },
        {
            id: 7,
            name: "Afnan 9PM",
            brand: "Afnan",
            description: "Hit wieczornych wyjść – porównywany do Jean Paul Gaultier Ultra Male. Słodki, owocowy, z wanilią i tonką. Mega komplementogenny.",
            originalPrice: "130 zł / 100 ml",
            image: "fas fa-clock",
            category: "afnan",
            sizes: [
                { size: "3 ml", price: "12 zł" },
                { size: "5 ml", price: "18 zł" },
                { size: "10 ml", price: "32 zł" }
            ]
        }
    ];

    // Load products
    function loadProducts(filter = 'all') {
        const productsGrid = $('#products-grid');
        productsGrid.empty();
        
        const filteredProducts = filter === 'all' 
            ? products 
            : products.filter(product => product.category === filter);
        
        filteredProducts.forEach(product => {
            const minPrice = product.sizes[0].price;
            const maxPrice = product.sizes[product.sizes.length - 1].price;
            
            const productCard = `
                <div class="product-card" data-id="${product.id}" data-category="${product.category}">
                    <div class="product-image">
                        <i class="${product.image}"></i>
                    </div>
                    <div class="product-info">
                        <h3>${product.name}</h3>
                        <div class="product-brand">${product.brand}</div>
                        <p>${product.description}</p>
                        <div class="original-price">Oryginał: ${product.originalPrice}</div>
                        <div class="product-price-range">Odlewki: ${minPrice} - ${maxPrice}</div>
                        <button class="choose-size-btn" data-id="${product.id}">
                            <i class="fas fa-shopping-bag"></i> Wybierz pojemność
                        </button>
                    </div>
                </div>
            `;
            productsGrid.append(productCard);
        });
    }

    // Filter functionality
    $('.filter-btn').on('click', function() {
        const filter = $(this).data('filter');
        
        // Update active button
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');
        
        // Add neon effect to active button
        $('.filter-btn').css({
            'box-shadow': 'none',
            'border-color': 'rgba(212, 175, 55, 0.3)'
        });
        $(this).css({
            'box-shadow': 'var(--neon-glow)',
            'border-color': 'var(--gold)'
        });
        
        // Load filtered products
        loadProducts(filter);
    });

    // Modal functionality
    let currentProduct = null;
    let selectedSize = null;

    // Open modal when choose size button is clicked
    $(document).on('click', '.choose-size-btn', function() {
        const productId = $(this).data('id');
        currentProduct = products.find(p => p.id === productId);
        selectedSize = null;
        
        if (currentProduct) {
            openSizeModal(currentProduct);
        }
    });

    function openSizeModal(product) {
        $('#modalIcon').attr('class', product.image);
        $('#modalProductName').text(product.name);
        $('#modalProductDesc').text(product.description);
        
        // Load size buttons
        const sizeButtons = $('#sizeButtons');
        sizeButtons.empty();
        
        product.sizes.forEach(size => {
            const sizeBtn = `
                <button class="size-btn" data-size="${size.size}" data-price="${size.price}">
                    ${size.size}
                    <span class="size-info">${size.price}</span>
                </button>
            `;
            sizeButtons.append(sizeBtn);
        });
        
        // Reset selected price and button
        $('#selectedPrice').text('Wybierz pojemność');
        $('#addToCartModal').prop('disabled', true);
        
        // Show modal
        $('#sizeModal').addClass('active');
        $('body').css('overflow', 'hidden');
    }

    // Close modal
    $('.modal-close, .modal-overlay').on('click', function(e) {
        if (e.target === this || $(e.target).hasClass('modal-close')) {
            closeModal();
        }
    });

    function closeModal() {
        $('#sizeModal').removeClass('active');
        $('body').css('overflow', 'auto');
        currentProduct = null;
        selectedSize = null;
    }

    // Size selection
    $(document).on('click', '.size-btn', function() {
        $('.size-btn').removeClass('active');
        $(this).addClass('active');
        
        selectedSize = {
            size: $(this).data('size'),
            price: $(this).data('price')
        };
        
        $('#selectedPrice').text(selectedSize.price);
        $('#addToCartModal').prop('disabled', false);
    });

    // Add to cart from modal
    $('#addToCartModal').on('click', function() {
        if (currentProduct && selectedSize) {
            addToCart(currentProduct, selectedSize);
            closeModal();
        }
    });

    // Cart functionality
    let cart = [];
    let cartCount = 0;

    function addToCart(product, size) {
        const cartItem = {
            id: product.id + '-' + size.size,
            product: product,
            size: size.size,
            price: size.price,
            quantity: 1
        };
        
        // Check if item already exists in cart
        const existingItem = cart.find(item => item.id === cartItem.id);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push(cartItem);
        }
        
        cartCount++;
        updateCartCount();
        
        // Show notification
        showNotification(`${product.name} (${size.size}) dodany do koszyka!`);
    }

    function updateCartCount() {
        $('.cart-count').text(cartCount);
    }

    function showNotification(message) {
        // Add neon effect to cart icon
        $('.cart-icon').css('text-shadow', 'var(--neon-text-glow)');
        setTimeout(() => {
            $('.cart-icon').css('text-shadow', 'none');
        }, 1000);
        
        // Show notification
        $('body').append(`
            <div class="cart-notification">
                <i class="fas fa-check"></i> ${message}
            </div>
        `);
        
        setTimeout(() => {
            $('.cart-notification').fadeOut(300, function() {
                $(this).remove();
            });
        }, 2000);
    }

    // Smooth scrolling for navigation links
    $('nav a').on('click', function(e) {
        if (this.hash !== '') {
            e.preventDefault();
            const hash = this.hash;
            
            // Update active nav link
            $('.nav-link').removeClass('active');
            $(this).addClass('active');
            
            $('html, body').animate({
                scrollTop: $(hash).offset().top - 80
            }, 800);
        }
    });

    // Hero button smooth scroll
    $('.hero .btn').on('click', function(e) {
        e.preventDefault();
        const hash = $(this).attr('href');
        $('html, body').animate({
            scrollTop: $(hash).offset().top - 80
        }, 800);
    });

    // Search functionality
    $('.search-btn').on('click', function(e) {
        e.preventDefault();
        const searchTerm = prompt('Wpisz nazwę perfum, których szukasz:');
        if (searchTerm) {
            alert('Szukamy: ' + searchTerm + '\n\nTa funkcja będzie pełna w pełnej wersji sklepu!');
        }
    });

    // Cart icon click
    $('.cart-icon').on('click', function(e) {
        e.preventDefault();
        if (cart.length === 0) {
            alert('Twój koszyk jest pusty!');
        } else {
            let cartContent = 'Twój koszyk:\n\n';
            cart.forEach(item => {
                cartContent += `• ${item.product.name} (${item.size}) - ${item.price} x ${item.quantity}\n`;
            });
            const total = cart.reduce((sum, item) => {
                const price = parseInt(item.price);
                return sum + (price * item.quantity);
            }, 0);
            cartContent += `\nŁącznie: ${total} zł`;
            alert(cartContent);
        }
    });

    // Initialize
    loadProducts();
    updateCartCount();

    // Header scroll effect
    $(window).scroll(function() {
        if ($(window).scrollTop() > 100) {
            $('header').css('background', 'rgba(5, 5, 5, 0.98)');
        } else {
            $('header').css('background', 'rgba(10, 10, 10, 0.95)');
        }
    });

    // Add hover effects to social links
    $('.social-link').hover(
        function() {
            $(this).css('transform', 'translateY(-3px) scale(1.1)');
        },
        function() {
            $(this).css('transform', 'translateY(0) scale(1)');
        }
    );

    // Close modal with ESC key
    $(document).on('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
});