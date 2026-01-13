// PRODUCTS PAGE FUNCTIONALITY
let filteredProducts = [...products];
let currentSort = 'default';
let currentCategory = 'all';
let maxPrice = 100;

document.addEventListener('DOMContentLoaded', () => {
    loadCategoryFilters();
    displayProducts();
    setupFilterListeners();
});

// Load category filters
function loadCategoryFilters() {
    const container = document.getElementById('categoryFilters');
    const allCategories = [...new Set(products.map(p => p.category))];
    
    container.innerHTML = `
        <label class="filter-checkbox">
            <input type="radio" name="category" value="all" checked onchange="applyFilters()">
            <span>All Categories</span>
        </label>
    ` + allCategories.map(cat => `
        <label class="filter-checkbox">
            <input type="radio" name="category" value="${cat}" onchange="applyFilters()">
            <span>${cat}</span>
        </label>
    `).join('');
}

// Setup filter listeners
function setupFilterListeners() {
    const sortSelect = document.getElementById('sortSelect');
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            applyFilters();
        });
    }
    
    if (priceRange) {
        priceRange.addEventListener('change', (e) => {
            maxPrice = parseInt(e.target.value);
            priceValue.textContent = maxPrice;
            applyFilters();
        });
    }
}

// Apply all filters
function applyFilters() {
    const selectedCategory = document.querySelector('input[name="category"]:checked').value;
    currentCategory = selectedCategory;
    
    filteredProducts = products.filter(product => {
        const categoryMatch = selectedCategory === 'all' || product.category === selectedCategory;
        const priceMatch = product.price <= maxPrice;
        return categoryMatch && priceMatch;
    });
    
    sortProducts();
    displayProducts();
}

// Sort products
function sortProducts() {
    switch(currentSort) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            filteredProducts.reverse();
            break;
        default:
            // Keep original order
            break;
    }
}

// Display products
function displayProducts() {
    const container = document.getElementById('productsGrid');
    const countElement = document.getElementById('productCount');
    
    countElement.textContent = `Showing ${filteredProducts.length} product${filteredProducts.length !== 1 ? 's' : ''}`;
    
    if (filteredProducts.length === 0) {
        container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem; color: #6b7280;">No products found. Try adjusting your filters.</p>';
        return;
    }
    
    container.innerHTML = filteredProducts.map((product, index) => `
        <div class="product-card" style="animation: fadeInUp 0.4s ease ${(index % 4) * 0.1}s both;">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    <span>${generateStars(product.rating)}</span>
                    <span>${product.rating}</span>
                    <span>(${product.reviews})</span>
                </div>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')})">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Reset filters
function resetFilters() {
    document.querySelector('input[name="category"][value="all"]').checked = true;
    document.getElementById('sortSelect').value = 'default';
    document.getElementById('priceRange').value = '100';
    document.getElementById('priceValue').textContent = '100';
    currentSort = 'default';
    currentCategory = 'all';
    maxPrice = 100;
    applyFilters();
}