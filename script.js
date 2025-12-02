// A database of all books with their price for better management
const BOOK_DATABASE = {
    "Among the Silent Pines": 12.99,
    "Sanctuary of Secrets": 9.50,
    "Diary of a Wimpy Kid": 7.75,
    "The Night Circus": 15.00,
    "Where the Crawdads Sing": 11.25,
    "Project Hail Mary": 13.99,
    "Pride and Prejudice": 6.50,
    // Add more books here as you expand your store!
};

let cart = JSON.parse(localStorage.getItem("cartItems")) || [];

// --- Custom Message Display (Replacing alert()) ---
function showMessage(text) {
    const messageBox = document.getElementById('message-feedback');
    if (messageBox) {
        messageBox.textContent = text;
        messageBox.style.display = 'block';
        messageBox.style.opacity = '1';

        // Hide after 3 seconds
        setTimeout(() => {
            messageBox.style.opacity = '0';
            setTimeout(() => messageBox.style.display = 'none', 500); // Wait for transition
        }, 3000);
    } else {
        // Fallback if not on a page with the message box
        console.log(text);
    }
}

function addToCart(bookName) {
    const price = BOOK_DATABASE[bookName];

    if (price) {
        // Store an object in the cart array
        cart.push({ name: bookName, price: price });
        showMessage(bookName + " ($" + price.toFixed(2) + ") added to cart!");
        localStorage.setItem("cartItems", JSON.stringify(cart));
        // If on the cart page, reload it to reflect the change immediately
        if (document.getElementById('cart-box')) {
            loadCart();
        }
    } else {
        showMessage("Error: Book details not found!");
    }
}

function loadCart() {
    let box = document.getElementById("cart-box");
    box.innerHTML = ''; // Clear previous content
    let total = 0;

    if (cart.length === 0) {
        box.innerHTML = "<p class='empty-cart'>Your cart is empty. Time to find a new adventure!</p>";
        return;
    }

    // Header Row
    box.innerHTML += `
        <div class="cart-header cart-item">
            <p>Item</p>
            <p>Price</p>
            <p>Action</p>
        </div>
    `;

    // Loop through all items in the cart
    cart.forEach((item, index) => {
        let div = document.createElement("div");
        div.className = "cart-item cart-entry";
        div.innerHTML = `
            <p>📚 ${item.name}</p>
            <p>$${item.price.toFixed(2)}</p>
            <button onclick="removeFromCart(${index})">Remove</button>
        `;
        box.appendChild(div);
        total += item.price;
    });

    // Display the total price and Checkout button
    let totalDiv = document.createElement("div");
    totalDiv.className = "cart-total";
    totalDiv.innerHTML = `
        <h2>Total: $${total.toFixed(2)}</h2>
        <button class="checkout-button" onclick="openCheckoutModal()">Proceed to Checkout</button>
    `;
    box.appendChild(totalDiv);
}

function removeFromCart(index) {
    cart.splice(index, 1); // Remove the item at the specific index
    localStorage.setItem("cartItems", JSON.stringify(cart));
    showMessage("Item removed from cart.");
    loadCart(); // Reload the cart display
}


// --- Review Form Logic ---
function submitReview(event) {
    event.preventDefault(); // Stop the form from refreshing the page

    const name = document.getElementById('reviewer-name').value;
    const rating = document.querySelector('input[name="rating"]:checked');
    const reviewText = document.getElementById('review-text').value;

    if (!name || !rating || !reviewText) {
        showMessage("Please fill in all fields and select a rating.");
        return;
    }

    // In a real app, you would send this data to a server/database.
    // For now, we'll simulate success and display the review.
    
    // Create a new review object (simulated persistence)
    const newReview = {
        name: name,
        stars: rating.value,
        text: reviewText,
        date: new Date().toLocaleDateString('en-US')
    };
    
    // Get existing reviews (if any) and add the new one
    let reviews = JSON.parse(localStorage.getItem('bookstoreReviews')) || [];
    reviews.unshift(newReview); // Add to the beginning
    localStorage.setItem('bookstoreReviews', JSON.stringify(reviews));

    showMessage("Thank you, " + name + "! Your review has been submitted.");

    // Clear the form and reload reviews on the page
    event.target.reset();
    loadReviews(); 
}

// Loads reviews from local storage and displays them (for reviews.html)
function loadReviews() {
    const reviews = JSON.parse(localStorage.getItem('bookstoreReviews')) || [];
    const reviewList = document.getElementById('review-list');
    
    // Existing static reviews
    const staticReviews = [
        { name: "Jane Doe", stars: 5, text: "A peaceful place for book lovers! The selection is fantastic and the theme is so calming.", date: "10/25/2024" },
        { name: "John Smith", stars: 4, text: "Beautiful website and great collection. Wish there were more classic options!", date: "10/24/2024" },
    ];

    // Combine static and submitted reviews (submitted first)
    const allReviews = [...reviews, ...staticReviews];

    reviewList.innerHTML = ''; // Clear existing content

    allReviews.forEach(review => {
        const starRating = '⭐'.repeat(review.stars);
        const reviewElement = document.createElement('div');
        reviewElement.className = 'review-card';
        reviewElement.innerHTML = `
            <div class="review-header">
                <span class="review-name">${review.name}</span>
                <span class="review-date">${review.date}</span>
            </div>
            <p class="review-stars">${starRating}</p>
            <p class="review-text">${review.text}</p>
        `;
        reviewList.appendChild(reviewElement);
    });
}


// --- Checkout Modal Logic (For cart.html) ---
function openCheckoutModal() {
    if (cart.length === 0) {
        showMessage("Your cart is empty! Cannot proceed to checkout.");
        return;
    }
    document.getElementById('checkout-modal').style.display = 'flex';
}

function closeCheckoutModal() {
    document.getElementById('checkout-modal').style.display = 'none';
}

function submitCheckout(event) {
    event.preventDefault(); // Stop form submission

    const name = document.getElementById('checkout-name').value;
    const address = document.getElementById('checkout-address').value;

    if (!name || !address) {
        showMessage("Please fill in all required fields.");
        return;
    }

    // 1. Simulate Order Processing
    showMessage(`Order placed successfully! Thank you, ${name}. Your books will be shipped to ${address}.`);
    
    // 2. Clear Cart and Local Storage
    cart = [];
    localStorage.removeItem("cartItems");

    // 3. Update UI and Close Modal
    loadCart();
    closeCheckoutModal();
}
let quotes = [
    "Books are a uniquely portable magic.",
    "Reading is dreaming with open eyes.",
    "Books wash the dust from everyday life.",
    "A room without books is like a body without soul."
];

function randomQuote() {
    let q = document.getElementById("q");
    q.textContent = quotes[Math.floor(Math.random() * quotes.length)];
}
