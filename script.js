// Sample Data
const products = [
    {
        title: "Herbal Hair Oil 200ml",
        price: "₹167",
        rating: "4.3 ★",
        image: "https://via.placeholder.com/150"
    },
    {
        title: "Nat Habit Face Pack",
        price: "₹254",
        rating: "4.0 ★",
        image: "https://via.placeholder.com/150"
    },
    {
        title: "Magic Face Wash",
        price: "₹299",
        rating: "4.1 ★",
        image: "https://via.placeholder.com/150"
    },
    {
        title: "Ghar Soaps Magic Bar",
        price: "₹188",
        rating: "4.0 ★",
        image: "https://via.placeholder.com/150"
    }
];

// Load products into the Grid
const productGrid = document.getElementById('productGrid');

products.forEach(product => {
    const card = document.createElement('div');
    card.classList.add('product-card');

    card.innerHTML = `
        <img src="${product.image}" alt="${product.title}">
        <div>
            <div class="product-title">${product.title}</div>