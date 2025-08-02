// Global variables
let flowerCount = 8;
let isAnimating = false;

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    console.log('💐 Bouquet for Liz website loaded! 🎈');
    
               setupFlowerInteractions();
           setupMonkeyAnimations();
           setupBouquetAnimations();
    createFloatingParticles();
    
               // Keyboard shortcuts
           document.addEventListener('keydown', function(e) {
               if (e.key.toLowerCase() === 'f') {
                   addFlowerToBouquet();
               } else if (e.key.toLowerCase() === 'm') {
                   createMonkeyBurst();
               }
           });
});

// Flower interaction setup
function setupFlowerInteractions() {
    const flowers = document.querySelectorAll('.flower');
    
    flowers.forEach(flower => {
        flower.addEventListener('mouseenter', function() {
            if (!isAnimating) {
                this.style.transform = 'scale(1.1) rotate(5deg)';
                createSparkles(this);
            }
        });
        
        flower.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
        
        flower.addEventListener('click', function() {
            if (!isAnimating) {
                createCelebrationEffect(this);
                this.style.animation = 'bloom 0.5s ease-in-out';
                setTimeout(() => {
                    this.style.animation = '';
                }, 500);
            }
        });
    });
}

// Add new flower to bouquet
function addFlowerToBouquet() {
    if (isAnimating) return;
    
    isAnimating = true;
    flowerCount++;
    
    const bouquet = document.querySelector('.bouquet');
    const newFlower = createFlowerElement();
    
    // Add the new flower
    bouquet.appendChild(newFlower);
    
    // Add new stem
    addNewStem();
    
    // Update counter
    const flowerCountElement = document.getElementById('flower-count');
    flowerCountElement.textContent = flowerCount;
    
    // Create celebration effect
    createCelebrationEffect(newFlower);
    
    // Setup interactions for new flower
    setupFlowerInteractions();
    
    console.log(`🌸 Added flower #${flowerCount} to Liz's bouquet!`);
    
    setTimeout(() => {
        isAnimating = false;
    }, 1000);
}

// Create flower element
function createFlowerElement() {
    const flowerTypes = ['rose', 'tulip', 'daisy', 'sunflower', 'lily', 'orchid'];
    const randomType = flowerTypes[Math.floor(Math.random() * flowerTypes.length)];
    const flowerNumber = flowerCount;

    const flower = document.createElement('div');
    flower.className = `flower flower-${flowerNumber}`;
    flower.setAttribute('data-type', randomType);

    // New flower HTML structure
    flower.innerHTML = `
        <div class="f-wrapper f-wrapper--${flowerNumber}">
            <div class="flower__line"></div>
            <div class="f">
                <div class="flower__leaf flower__leaf--1"></div>
                <div class="flower__leaf flower__leaf--2"></div>
                <div class="flower__leaf flower__leaf--3"></div>
                <div class="flower__leaf flower__leaf--4"></div>
                <div class="flower__leaf flower__leaf--5"></div>
                <div class="flower__leaf flower__leaf--6"></div>
                <div class="flower__leaf flower__leaf--7"></div>
                <div class="flower__leaf flower__leaf--8"></div>
            </div>
        </div>
    `;

    // Position the new flower (example positions, more can be added)
    const positions = [
        { top: '120px', left: '45%' },
        { top: '140px', right: '25%' },
        { top: '160px', left: '35%' },
        { top: '180px', right: '35%' },
        { top: '200px', left: '25%' },
        { top: '220px', right: '45%' }
    ];

    const position = positions[(flowerNumber - 9) % positions.length]; // Adjust index for new flowers
    flower.style.position = 'absolute';
    flower.style.top = position.top;
    if (position.left) {
        flower.style.left = position.left;
        flower.style.transform = 'translateX(-50%)';
    } else {
        flower.style.right = position.right;
    }

    return flower;
}

// Add new stem to bundle
function addNewStem() {
    const stemBundle = document.querySelector('.stem-bundle');
    const newStem = document.createElement('div');
    newStem.className = `stem stem-${flowerCount}`;
    
    // Random rotation for natural look
    const rotations = [-5, -2, 1, 4, -3, 2, -1, 3];
    const rotation = rotations[(flowerCount - 1) % rotations.length];
    newStem.style.transform = `rotate(${rotation}deg)`;
    
    stemBundle.appendChild(newStem);
}

// Create sparkles effect
function createSparkles(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            width: 4px;
            height: 4px;
            background: radial-gradient(circle, #fff, #ffd700);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            animation: sparkle 1s ease-out forwards;
        `;
        
        const angle = (i * 45) * Math.PI / 180;
        const distance = 25;
        const endX = centerX + Math.cos(angle) * distance;
        const endY = centerY + Math.sin(angle) * distance;
        
        sparkle.style.setProperty('--end-x', endX + 'px');
        sparkle.style.setProperty('--end-y', endY + 'px');
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }
}

// Create celebration effect
function createCelebrationEffect(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Create confetti
    for (let i = 0; i < 15; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            width: 8px;
            height: 8px;
            background: ${['#ff6b9d', '#4ecdc4', '#ffd93d', '#a8e6cf', '#ff9ff3'][Math.floor(Math.random() * 5)]};
            border-radius: 2px;
            pointer-events: none;
            z-index: 1000;
            animation: confettiFall 2s ease-out forwards;
        `;
        
        const angle = Math.random() * 360 * Math.PI / 180;
        const distance = 50 + Math.random() * 50;
        const endX = centerX + Math.cos(angle) * distance;
        const endY = centerY + Math.sin(angle) * distance + 100;
        
        confetti.style.setProperty('--end-x', endX + 'px');
        confetti.style.setProperty('--end-y', endY + 'px');
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 2000);
    }
}

// Monkey animations setup
function setupMonkeyAnimations() {
    const monkeys = document.querySelectorAll('.monkey');

    monkeys.forEach((monkey, index) => {
        // Random movement
        const randomX = (Math.random() - 0.5) * 20;
        const randomY = (Math.random() - 0.5) * 10;

        monkey.style.animation = `float 4s ease-in-out infinite`;
        monkey.style.animationDelay = `${index * 0.5}s`;

        monkey.addEventListener('click', function() {
            createMonkeyEffect(this);
        });
    });
}

// Create monkey effect
function createMonkeyEffect(monkey) {
    const rect = monkey.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Create sparkle effect
    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            width: 4px;
            height: 4px;
            background: radial-gradient(circle, #fff, #ffd700);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            animation: sparkle 1s ease-out forwards;
        `;

        const angle = (i * 45) * Math.PI / 180;
        const distance = 25;
        const endX = centerX + Math.cos(angle) * distance;
        const endY = centerY + Math.sin(angle) * distance;

        sparkle.style.setProperty('--end-x', endX + 'px');
        sparkle.style.setProperty('--end-y', endY + 'px');

        document.body.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }

    // Add bounce effect to monkey
    monkey.style.transform = 'scale(1.3)';
    setTimeout(() => {
        monkey.style.transform = 'scale(1)';
    }, 300);
}

// Create floating particles
function createFloatingParticles() {
    const colors = ['#ff6b9d', '#4ecdc4', '#ffd93d', '#a8e6cf', '#ff9ff3'];
    
    setInterval(() => {
        if (Math.random() < 0.3) { // 30% chance every interval
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                left: ${Math.random() * window.innerWidth}px;
                top: ${window.innerHeight + 10}px;
                width: 4px;
                height: 4px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                border-radius: 50%;
                pointer-events: none;
                z-index: 50;
                animation: floatParticle 8s linear forwards;
            `;
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 8000);
        }
    }, 2000);
}

// Setup bouquet animations
function setupBouquetAnimations() {
    const bouquet = document.querySelector('.bouquet');
    const ribbon = document.querySelector('.bouquet-ribbon');
    
    // Gentle sway animation for the entire bouquet
    bouquet.style.animation = 'sway 6s ease-in-out infinite';
    
    // Ribbon animation
    if (ribbon) {
        ribbon.style.animation = 'ribbonSway 4s ease-in-out infinite';
    }
}

// Create monkey burst effect
function createMonkeyBurst() {
    const monkeys = document.querySelectorAll('.monkey');
    monkeys.forEach((monkey, index) => {
        setTimeout(() => {
            createMonkeyEffect(monkey);
        }, index * 100);
    });
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes bloom {
        0% { transform: scale(1); }
        50% { transform: scale(1.2); }
        100% { transform: scale(1); }
    }
    
    @keyframes sparkle {
        0% {
            transform: translate(0, 0) scale(0);
            opacity: 1;
        }
        100% {
            transform: translate(calc(var(--end-x) - 50%), calc(var(--end-y) - 50%)) scale(1);
            opacity: 0;
        }
    }
    
    @keyframes confettiFall {
        0% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translate(calc(var(--end-x) - 50%), calc(var(--end-y) - 50%)) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes balloonPop {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(calc(var(--end-x) - 50%), calc(var(--end-y) - 50%)) scale(0);
            opacity: 0;
        }
    }
    
    @keyframes floatParticle {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.8;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes sway {
        0%, 100% { transform: rotate(0deg); }
        50% { transform: rotate(1deg); }
    }
    
    @keyframes ribbonSway {
        0%, 100% { transform: translateX(-50%) rotate(0deg); }
        50% { transform: translateX(-50%) rotate(2deg); }
    }
`;

document.head.appendChild(style);

console.log('🐒 Monkey characters initialized!');
console.log('💐 Beautiful bouquet ready for Liz!');
  