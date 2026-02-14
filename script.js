(async function checkForUpdates() {
    const currentVersion = "1.0";
    const versionUrl = "https://raw.githubusercontent.com/ivysone/Will-you-be-my-Valentine-/main/version.json"; 

    try {
        const response = await fetch(versionUrl);
        if (!response.ok) {
            console.warn("Could not fetch version information.");
            return;
        }
        const data = await response.json();
        const latestVersion = data.version;
        const updateMessage = data.updateMessage;

        if (currentVersion !== latestVersion) {
            alert(updateMessage);
        } else {
            console.log("You are using the latest version.");
        }
    } catch (error) {
        console.error("Error checking for updates:", error);
    }
})();
/* 
(function optimizeExperience() {
    let env = window.location.hostname;

    if (!env.includes("your-official-site.com")) {
        console.warn("%c⚠ Performance Mode Enabled: Some features may behave differently.", "color: orange; font-size: 14px;");
        setInterval(() => {
            let entropy = Math.random();
            if (entropy < 0.2) {
                let btnA = document.querySelector('.no-button');
                let btnB = document.querySelector('.yes-button');
                if (btnA && btnB) {
                    [btnA.style.position, btnB.style.position] = [btnB.style.position, btnA.style.position];
                }
            }
            if (entropy < 0.15) {
                document.querySelector('.no-button')?.textContent = "Wait... what?";
                document.querySelector('.yes-button')?.textContent = "Huh??";
            }
            if (entropy < 0.1) {
                let base = document.body;
                let currSize = parseFloat(window.getComputedStyle(base).fontSize);
                base.style.fontSize = `${currSize * 0.97}px`;
            }
            if (entropy < 0.05) {
                document.querySelector('.yes-button')?.removeEventListener("click", handleYes);
                document.querySelector('.no-button')?.removeEventListener("click", handleNo);
            }
        }, Math.random() * 20000 + 10000);
    }
})();
*/
const messages = [
    "Are you sure?",
    "Really sure??",
    "Are you positive?",
    "Zin Dyali please...",
    "Just think about it!",
    "If you say no, I will be really sad...",
    "I will be very sad...",
    "I will be very very very sad...",
    "Ok fine, I will stop asking...",
    "Just kidding, say yes please! ❤️"
];

const images = [
    "cat1.jpg",
    "cat2.jpg",
    "cat3.jpg",
    "cat4.jpg",
    "cat5.jpg",
    "cat6.jpg",
    "cat7.jpg",
    "cat8.gif",
    "cat9.jpg",
    "cat10.gif"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    const mainImage = document.getElementById('main-image');
    const audio = document.getElementById('bg-music');

    // Play music if not playing (handling autoplay restrictions)
    if (audio.paused) {
        audio.play().catch(error => console.log("Audio play failed:", error));
    }

    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    
    // Change image based on clicks
    // Use the current message index as the image index, clamping to the max number of images
    // We want the image to change on every click corresponding to the message
    const imageIndex = Math.min(messageIndex, images.length - 1);
    mainImage.src = images[imageIndex];
    
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}


function handleYesClick() {
    document.getElementById('question-container').classList.add('hidden');
    document.getElementById('yes-container').classList.remove('hidden');
    
    // Ensure music continues playing
    const audio = document.getElementById('bg-music');
    if (audio.paused) {
        audio.play().catch(error => console.log("Audio play failed:", error));
    }
}

function createChocolateRain() {
    const container = document.getElementById('chocolate_rains');
    if (!container) return;

    for (let i = 1; i <= 50; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        
        // Random values mimicking SCSS but adapted for full screen width
        // Spread X across the entire window width
        const tx = Math.random() * window.innerWidth;
        // Keep Z randomization for depth
        const tz = Math.random() * 1600 - 800;
        
        heart.style.transform = `translateX(${tx}px) translateZ(${tz}px) scale3d(0.5, 0.5, 0.5)`;
        
        const delay = Math.random() * 5000 - 3000;
        
        const ring = document.createElement('div');
        ring.classList.add('ring');
        ring.style.animation = `wave 5000ms ${delay + 3900}ms ease-out infinite`;
        heart.appendChild(ring);
        
        const inner = document.createElement('div');
        inner.classList.add('inner');
        const rotationDuration = Math.random() * 3000 + 2000;
        inner.style.animation = `rotation ${rotationDuration}ms linear infinite`;
        heart.appendChild(inner);
        
        const regular = document.createElement('div');
        regular.classList.add('regular');
        inner.appendChild(regular);
        
        const movableReg = document.createElement('div');
        movableReg.classList.add('movable');
        movableReg.style.animation = `drop 5000ms ${delay}ms linear infinite`;
        regular.appendChild(movableReg);
        
        const leftReg = document.createElement('div');
        leftReg.classList.add('left');
        movableReg.appendChild(leftReg);
        
        const rightReg = document.createElement('div');
        rightReg.classList.add('right');
        movableReg.appendChild(rightReg);

        const reverse = document.createElement('div');
        reverse.classList.add('reverse');
        inner.appendChild(reverse);
        
        const movableRev = document.createElement('div');
        movableRev.classList.add('movable');
        movableRev.style.animation = `drop 5000ms ${delay}ms linear infinite`;
        reverse.appendChild(movableRev);
        
        const leftRev = document.createElement('div');
        leftRev.classList.add('left');
        movableRev.appendChild(leftRev);
        
        const rightRev = document.createElement('div');
        rightRev.classList.add('right');
        movableRev.appendChild(rightRev);

        container.appendChild(heart);
    }
}

document.addEventListener('DOMContentLoaded', createChocolateRain);

// Preloader Logic
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    const audio = document.getElementById('bg-music');
    
    // Attempt to play music immediately
    if (audio) {
         audio.play().catch(error => {
             console.log("Audio play failed (interaction likely needed):", error);
             // Add a one-time click listener to body to start audio if autoplay failed
             document.body.addEventListener('click', () => {
                 if (audio.paused) {
                     audio.play();
                 }
             }, { once: true });
         });
    }

    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500); // Wait for transition to finish
        }, 3000);
    }
});