var totalCandles = 8;
let confettiRunning = false;

function createConfetti() {
    const colors = ['red', 'blue', 'green', 'yellow', 'orange', 'purple', 'pink', 'cyan', 'lime'];
    const container = document.getElementById('confetti-container');
    
    if (!container) return;

    // Create particles continuously while confetti is running
    const interval = setInterval(() => {
        if (!confettiRunning) {
            clearInterval(interval);
            return;
        }

        for (let i = 0; i < colors.length; i++) {
            const particle = document.createElement('div');
            const color = colors[Math.floor(Math.random() * colors.length)];
            const xPos = Math.random() * window.innerWidth;
            const duration = 2 + Math.random() * 1.5; // 2-3.5s fall time
            const size = 6 + Math.floor(Math.random() * 6); // Random size between 6-12px for pixelated look
            
            particle.classList.add('confetti-particle', `confetti-${color}`);
            particle.style.left = xPos + 'px';
            particle.style.top = '-10px';
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.animation = `confetti-fall ${duration}s linear forwards`;
            particle.style.backgroundColor = color;
            
            container.appendChild(particle);

            // Remove particle after animation
            setTimeout(() => particle.remove(), duration * 1000);
        }
    }, 100); // Create new batch every 100ms
}

function showMessageModal() {
    confettiRunning = false;
    const modal = document.getElementById('message-modal');
    if (modal) {
        modal.classList.remove('hidden');
    }
}

function imageClickHandler(event) {
    const image = event.target;
    image.style.animation = 'extinguish 0.3s forwards';
    totalCandles -= 1;
    if (totalCandles === 0) {
        // make the cake and the candles slowly move down at the same the screen and disappear to reveal a message without scrolling
        const container = document.getElementById('cake-container');
        const ins = document.getElementsByClassName('ins')[0];
        ins.style.animation = 'fadeout 2s forwards';
        if (container) {
            container.style.animation = 'descend 4s forwards';
        }
        
        // Start confetti shower
        confettiRunning = true;
        createConfetti();
        
        // Show modal after 4 seconds (before container fully descends)
        setTimeout(showMessageModal, 4000);
    }
}

const images = document.querySelectorAll('.flame');

images.forEach(image => {
    image.addEventListener('click', imageClickHandler);
});

// Background music: try autoplay, otherwise show a play button fallback.
(function() {
    const audio = document.getElementById('bg-music');
    const control = document.getElementById('music-control');
    const toggle = document.getElementById('music-toggle');

    if (!audio || !control || !toggle) return;

    function showControl() {
        control.style.display = 'flex';
        control.setAttribute('aria-hidden', 'false');
    }

    // Always show the control button
    showControl();

    // Initialize button text from saved preference
    const saved = localStorage.getItem('musicOn');
    if (saved === 'false') {
        audio.pause();
        toggle.textContent = 'Play music';
    } else {
        // Try to autoplay. Browsers will reject without user gesture.
        const playPromise = audio.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                toggle.textContent = 'Pause music';
                localStorage.setItem('musicOn', 'true');
            }).catch(() => {
                // Autoplay blocked: update button text
                toggle.textContent = 'Play music';
            });
        }
    }

    toggle.addEventListener('click', () => {
        if (audio.paused) {
            audio.play().then(() => {
                toggle.textContent = 'Pause music';
                localStorage.setItem('musicOn', 'true');
            }).catch(() => {
                // If still blocked, keep the button visible
                showControl();
            });
        } else {
            audio.pause();
            toggle.textContent = 'Play music';
            localStorage.setItem('musicOn', 'false');
        }
    });
})();

// Modal close button handler
document.addEventListener('DOMContentLoaded', () => {
    const closeBtn = document.getElementById('close-modal');
    const modal = document.getElementById('message-modal');
    
    if (closeBtn && modal) {
        closeBtn.addEventListener('click', () => {
            modal.classList.add('hidden');
            confettiRunning = false; // Stop confetti when modal is closed
            createHearts(); // Start hearts animation
        });
    }
});