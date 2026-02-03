const noBtn = document.getElementById('noBtn');
const yesBtn = document.querySelector('.yes-btn');
const container = document.querySelector('.container');

// Function to move the button
function moveButton() {
    // Get viewport dimensions
    const maxWidth = window.innerWidth - noBtn.offsetWidth;
    const maxHeight = window.innerHeight - noBtn.offsetHeight;

    // Calculate random position
    // Add some padding so it doesn't go exactly to the edge
    const padding = 20;
    const randomX = Math.random() * (maxWidth - padding * 2) + padding;
    const randomY = Math.random() * (maxHeight - padding * 2) + padding;

    // Apply new position
    noBtn.style.position = 'fixed'; // Use fixed to move relative to viewport
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    
    // Add moving class for potential transitions (e.g. if we want it to wiggle)
    noBtn.classList.add('moving');
}

// Event listeners for Desktop (Mouse)
noBtn.addEventListener('mouseover', moveButton);

// Event listeners for Touch (Mobile)
// Using logic to prevent default touch action to stop clicking
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Prevent click
    moveButton();
});

// Just in case they manage to click it
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveButton();
});
