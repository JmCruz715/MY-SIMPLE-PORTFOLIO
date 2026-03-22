// Configuration
const CONFIG = {
    name: "JmCruz",
    quotes: [
        "Building the future, one line at a time.",
        "Code is poetry in motion.",
        "Creating digital experiences.",
        "Turning ideas into reality."
    ],
    socials: [
        { icon: "📱", url: "#", label: "Phone" },
        { icon: "💬", url: "#", label: "Discord" },
        { icon: "📷", url: "#", label: "Instagram" },
        { icon: "🎵", url: "#", label: "TikTok" }
    ],
    stats: [
        { value: "2+", label: "Years" },
        { value: "10+", label: "Projects" },
        { value: "5+", label: "Clients" }
    ],
    menuFolders: [
        {
            name: "About",
            icon: "📁",
            items: [
                { icon: "👤", label: "Profile", url: "#" },
                { icon: "📄", label: "Resume", url: "#" },
                { icon: "🎯", label: "Skills", url: "#" }
            ]
        },
        {
            name: "Projects",
            icon: "📁",
            items: [
                { icon: "🌐", label: "Web Apps", url: "#" },
                { icon: "📱", label: "Mobile", url: "#" },
                { icon: "🎮", label: "Games", url: "#" }
            ]
        },
        {
            name: "Contact",
            icon: "📁",
            items: [
                { icon: "📧", label: "Email", url: "#" },
                { icon: "💼", label: "LinkedIn", url: "#" },
                { icon: "🐙", label: "GitHub", url: "#" }
            ]
        }
    ]
};

// DOM Elements
const themeToggle = document.getElementById('themeToggle');
const menuButton = document.getElementById('menuButton');
const menuPanel = document.getElementById('menuPanel');
const profileName = document.getElementById('profileName');
const socialIcons = document.getElementById('socialIcons');
const statsContainer = document.getElementById('statsContainer');
const phTime = document.getElementById('phTime');
const pingValue = document.getElementById('pingValue');
const batteryFill = document.getElementById('batteryFill');
const batteryPercentage = document.getElementById('batteryPercentage');
const quoteText = document.getElementById('quoteText');

// Theme Management
let isDarkMode = true;

function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        isDarkMode = false;
        document.documentElement.setAttribute('data-theme', 'light');
    }
    updateThemeIcon();
}

function toggleTheme() {
    isDarkMode = !isDarkMode;
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    updateThemeIcon();
}

function updateThemeIcon() {
    themeToggle.textContent = isDarkMode ? '🌙' : '☀️';
}

themeToggle.addEventListener('click', toggleTheme);

// Menu Management
function initMenu() {
    menuPanel.innerHTML = CONFIG.menuFolders.map(folder => `
        <div class="menu-folder">
            <div class="menu-folder-header" onclick="toggleFolder(this)">
                <span class="folder-icon">${folder.icon}</span>
                <span class="folder-name">${folder.name}</span>
            </div>
            <div class="menu-folder-content">
                ${folder.items.map(item => `
                    <a href="${item.url}" class="menu-item">
                        <span class="menu-item-icon">${item.icon}</span>
                        <span>${item.label}</span>
                    </a>
                `).join('')}
            </div>
        </div>
    `).join('');
}

function toggleMenu() {
    menuButton.classList.toggle('active');
    menuPanel.classList.toggle('active');
}

function toggleFolder(header) {
    header.parentElement.classList.toggle('open');
}

menuButton.addEventListener('click', toggleMenu);

// Profile Name with Verified Badge
function initProfileName() {
    profileName.innerHTML = `
        ${CONFIG.name}
        <span class="verified-badge">✓</span>
    `;
}

// Social Icons
function initSocialIcons() {
    socialIcons.innerHTML = CONFIG.socials.map(social => `
        <a href="${social.url}" class="social-icon" title="${social.label}">
            ${social.icon}
        </a>
    `).join('');
}

// Stats Section
function initStats() {
    statsContainer.innerHTML = CONFIG.stats.map(stat => `
        <div class="stat-item">
            <div class="stat-value">${stat.value}</div>
            <div class="stat-label">${stat.label}</div>
        </div>
    `).join('');
}

// Philippines Time
function updatePhilippinesTime() {
    const now = new Date();
    const phTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Manila' }));
    const hours = phTime.getHours().toString().padStart(2, '0');
    const minutes = phTime.getMinutes().toString().padStart(2, '0');
    const seconds = phTime.getSeconds().toString().padStart(2, '0');
    document.getElementById('phTime').textContent = `${hours}:${minutes}:${seconds}`;
}

// Ping Simulation
function updatePing() {
    const ping = Math.floor(Math.random() * 50) + 10;
    pingValue.textContent = `${ping}ms`;
}

// Battery Status
async function updateBattery() {
    try {
        if ('getBattery' in navigator) {
            const battery = await navigator.getBattery();
            const level = Math.round(battery.level * 100);
            batteryFill.style.width = `${level}%`;
            batteryPercentage.textContent = `${level}%`;
            
            // Update color based on level
            if (level <= 20) {
                batteryFill.style.background = 'linear-gradient(90deg, #ef4444, #f87171)';
            } else if (level <= 50) {
                batteryFill.style.background = 'linear-gradient(90deg, #eab308, #facc15)';
            } else {
                batteryFill.style.background = 'linear-gradient(90deg, #22c55e, #4ade80)';
            }
            
            battery.addEventListener('levelchange', updateBattery);
        } else {
            // Fallback if Battery API not supported
            batteryFill.style.width = '100%';
            batteryPercentage.textContent = 'N/A';
        }
    } catch (e) {
        batteryFill.style.width = '75%';
        batteryPercentage.textContent = '75%';
    }
}

// Typing Effect
let currentQuoteIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeQuote() {
    const currentQuote = CONFIG.quotes[currentQuoteIndex];
    
    if (isDeleting) {
        quoteText.textContent = currentQuote.substring(0, currentCharIndex - 1);
        currentCharIndex--;
        typingSpeed = 50;
    } else {
        quoteText.textContent = currentQuote.substring(0, currentCharIndex + 1);
        currentCharIndex++;
        typingSpeed = 100;
    }
    
    if (!isDeleting && currentCharIndex === currentQuote.length) {
        isDeleting = true;
        typingSpeed = 2000; // Pause at end
    } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentQuoteIndex = (currentQuoteIndex + 1) % CONFIG.quotes.length;
        typingSpeed = 500; // Pause before new quote
    }
    
    setTimeout(typeQuote, typingSpeed);
}

// Background Music (optional - requires user interaction)
const bgMusic = document.getElementById('bgMusic');
let musicPlaying = false;

document.addEventListener('click', () => {
    if (!musicPlaying && bgMusic) {
        bgMusic.volume = 0.3;
        bgMusic.play().catch(() => {});
        musicPlaying = true;
    }
}, { once: true });

// Initialize Everything
function init() {
    initTheme();
    initMenu();
    initProfileName();
    initSocialIcons();
    initStats();
    updatePhilippinesTime();
    updatePing();
    updateBattery();
    typeQuote();
    
    // Update time every second
    setInterval(updatePhilippinesTime, 1000);
    
    // Update ping every 3 seconds
    setInterval(updatePing, 3000);
}

// Start when DOM is ready
document.addEventListener('DOMContentLoaded', init);
