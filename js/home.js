// HOME PAGE FUNCTIONALITY
document.addEventListener('DOMContentLoaded', () => {
    loadFeaturedProducts();
    loadCategories();
    loadReviews();
    setupNewsletterForm();
});

// Load featured products
function loadFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;
    
    const featured = products.slice(0, 6);
    
    container.innerHTML = featured.map((product, index) => `
        <div class="product-card" style="animation: fadeInUp 0.8s ease ${index * 0.1}s both;">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    <span>${generateStars(product.rating)}</span>
                    <span>${product.rating}</span>
                    <span>(${product.reviews} reviews)</span>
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

// Load categories
function loadCategories() {
    const container = document.getElementById('categoriesGrid');
    if (!container) return;
    
    container.innerHTML = categories.map((category, index) => `
        <div class="category-card" style="animation: fadeInUp 0.8s ease ${index * 0.1}s both;" onclick="navigateToCategory('${category.name}')">
            <div class="category-icon">${category.icon}</div>
            <h3 class="category-name">${category.name}</h3>
            <p style="color: #6b7280; font-size: 0.9rem;">${category.count} products</p>
        </div>
    `).join('');
}

// Load reviews
function loadReviews() {
    const container = document.getElementById('reviewsGrid');
    if (!container) return;
    
    container.innerHTML = reviews.map((review, index) => `
        <div class="review-card" style="animation: fadeInUp 0.8s ease ${index * 0.1}s both;">
            <div class="review-stars">${generateStars(review.rating)}</div>
            <p class="review-text">"${review.text}"</p>
            <div class="review-author">— ${review.name}</div>
            <div class="review-title">${review.title}</div>
        </div>
    `).join('');
}

// Setup newsletter form
function setupNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value;
        
        // Show success message
        const btn = form.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = '✓ Subscribed!';
        btn.style.background = '#10b981';
        
        setTimeout(() => {
            form.reset();
            btn.textContent = originalText;
            btn.style.background = '';
        }, 2000);
    });
}

// Navigate to category (for demo)
function navigateToCategory(categoryName) {
    // In a real app, this would filter products by category
    alert(`Viewing ${categoryName} products. Navigate to products page to see filters.`);
}