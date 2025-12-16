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

function createEmojiRain() {
    const emojis = ['❤️', '💖', '💕', '🥰', '😍', '😘', '💑', '💍', '💘', '💝'];
    const container = document.body;
    
    // Create 100 falling emojis
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const emoji = document.createElement('div');
            emoji.classList.add('emoji-rain');
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            
            // Random position and animation properties
            emoji.style.left = Math.random() * 100 + 'vw';
            emoji.style.animationDuration = (Math.random() * 2 + 2) + 's'; // 2-4s fall
            emoji.style.fontSize = (Math.random() * 1.5 + 1) + 'rem'; // 1-2.5rem size
            
            container.appendChild(emoji);

            // Cleanup after animation
            emoji.addEventListener('animationend', () => {
                emoji.remove();
            });
        }, i * 50); // Stagger creation
    }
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
