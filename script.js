document.addEventListener('DOMContentLoaded', () => {
    const loveBtn = document.getElementById('loveBtn');

    // Background floating hearts
    createFloatingHearts();

    // Button Click Event
    loveBtn.addEventListener('click', () => {
        createEmojiRain();
        confettiEffect();
    });
});

let isRaining = false;

function createEmojiRain() {
    if (isRaining) return; // Prevent multiple intervals
    isRaining = true;

    const emojis = ['❤️', '💖', '💕', '🥰', '😍', '😘', '💑', '💍', '💘', '💝', '🌸', '✨'];
    const container = document.body;

    // Create a new emoji every 100ms
    setInterval(() => {
        const emoji = document.createElement('div');
        emoji.classList.add('emoji-rain');
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];

        // Random position and animation properties
        emoji.style.left = Math.random() * 100 + 'vw';
        emoji.style.animationDuration = (Math.random() * 3 + 2) + 's'; // 2-5s fall
        emoji.style.fontSize = (Math.random() * 1.5 + 1.2) + 'rem'; // 1.2-2.7rem size

        container.appendChild(emoji);

        // Cleanup after animation
        emoji.addEventListener('animationend', () => {
            emoji.remove();
        });
    }, 100);
}

function createFloatingHearts() {
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('bg-heart');
        heart.innerHTML = '❤';

        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 10 + 10) + 's'; // 10-20s float
        heart.style.fontSize = (Math.random() * 5 + 2) + 'rem'; // 2-7rem size

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 20000);
    }, 1000); // New heart every second
}

function confettiEffect() {
    // Simple haptic or visual feedback if needed, currently covered by emoji rain
    console.log("Love is in the air! ❤️");
}
