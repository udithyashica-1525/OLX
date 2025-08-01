function searchItems() {
    const searchTerm = document.getElementById('search').value;
    alert('You searched for: ' + searchTerm);
    // Implement search functionality here
}

// Get all item elements
const items = document.querySelectorAll('.item');

// Optional: Display a message or take another action
function notifyItemClicked(item) {
    alert(`You clicked on: ${item.querySelector('h3').textContent}`);
}

// Attach the click event to each button in the items
items.forEach(item => {
    const button = item.querySelector('button');
    if (button) {
        button.addEventListener('click', () => notifyItemClicked(item));
    }
});

function showCheckout(itemName, itemPrice) {
    document.getElementById('item-name').innerText = `You are purchasing: ${itemName}`;
    document.getElementById('item-price').innerText = `₹ ${itemPrice}`;
    document.getElementById('checkout').style.display = 'block'; // Show the checkout section
}

// Optional: Add functionality to handle form submission
document.getElementById('checkout-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission
    alert('Purchase completed! Thank you for your order.'); // Display a message
    // Reset the checkout form
    document.getElementById('checkout').style.display = 'none'; // Hide the checkout section
    this.reset(); // Reset the form fields
});