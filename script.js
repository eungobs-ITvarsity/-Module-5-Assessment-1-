/* 
============================================
SOLAR SYSTEM APP - MAIN JAVASCRIPT FILE
============================================
Author: eungobs
Description: This file handles all the interactive
             functionality of the solar system visualization.
             
Features:
    - Planet orbit animation
    - User controls (speed, size, distance)
    - Planet selection and information display
    - Keyboard shortcuts
    - Responsive adjustments
    - Home button scroll to Explore section
============================================
*/

// ==========================================
// PLANET DATA ARRAY
// Contains all information for the 8 planets
// ==========================================
const planets = [
    {
        name: "Mercury",
        color: "#A9A9A9",
        radius: 10,
        distance: 100,
        orbitPeriod: 0.24,
        rotationSpeed: 0.5,
        description: "The smallest and innermost planet in the Solar System. It has no natural satellites.",
        facts: {
            "Type": "Terrestrial",
            "Diameter": "4,879 km",
            "Orbit Period": "88 Earth days",
            "Surface Temp": "-173°C to 427°C",
            "Moons": "None"
        },
        type: "Terrestrial",
        pageUrl: "mercury.html"
    },
    {
        name: "Venus",
        color: "#FFA500",
        radius: 15,
        distance: 140,
        orbitPeriod: 0.62,
        rotationSpeed: 0.3,
        description: "The second planet from the Sun. It is the hottest planet in our solar system.",
        facts: {
            "Type": "Terrestrial",
            "Diameter": "12,104 km",
            "Orbit Period": "225 Earth days",
            "Surface Temp": "462°C",
            "Moons": "None"
        },
        type: "Terrestrial",
        pageUrl: "venus.html"
    },
    {
        name: "Earth",
        color: "#1E90FF",
        radius: 16,
        distance: 180,
        orbitPeriod: 1,
        rotationSpeed: 1,
        description: "Our home planet and the only known celestial body to harbor life.",
        facts: {
            "Type": "Terrestrial",
            "Diameter": "12,756 km",
            "Orbit Period": "365.25 days",
            "Surface Temp": "-88°C to 58°C",
            "Moons": "1 (The Moon)"
        },
        type: "Terrestrial",
        pageUrl: "earth.html"
    },
    {
        name: "Mars",
        color: "#FF4500",
        radius: 13,
        distance: 220,
        orbitPeriod: 1.88,
        rotationSpeed: 0.8,
        description: "The fourth planet from the Sun, often called the 'Red Planet' due to its iron oxide surface.",
        facts: {
            "Type": "Terrestrial",
            "Diameter": "6,792 km",
            "Orbit Period": "687 Earth days",
            "Surface Temp": "-87°C to -5°C",
            "Moons": "2 (Phobos & Deimos)"
        },
        type: "Terrestrial",
        pageUrl: "mars.html"
    },
    {
        name: "Jupiter",
        color: "#FFD700",
        radius: 45,
        distance: 290,
        orbitPeriod: 11.86,
        rotationSpeed: 2.5,
        description: "The largest planet in our solar system, a gas giant with a prominent Great Red Spot.",
        facts: {
            "Type": "Gas Giant",
            "Diameter": "142,984 km",
            "Orbit Period": "11.9 Earth years",
            "Moons": "79+ known",
            "Ring System": "Faint"
        },
        type: "Gas Giant",
        pageUrl: "jupiter.html"
    },
    {
        name: "Saturn",
        color: "#F0E68C",
        radius: 40,
        distance: 370,
        orbitPeriod: 29.46,
        rotationSpeed: 2.2,
        description: "The sixth planet from the Sun, famous for its spectacular ring system.",
        facts: {
            "Type": "Gas Giant",
            "Diameter": "120,536 km",
            "Orbit Period": "29.5 Earth years",
            "Moons": "82+ known",
            "Rings": "Prominent"
        },
        type: "Gas Giant",
        pageUrl: "saturn.html"
    },
    {
        name: "Uranus",
        color: "#AFEEEE",
        radius: 30,
        distance: 440,
        orbitPeriod: 84.01,
        rotationSpeed: 1.8,
        description: "The seventh planet from the Sun, an ice giant with a unique sideways rotation.",
        facts: {
            "Type": "Ice Giant",
            "Diameter": "51,118 km",
            "Orbit Period": "84 Earth years",
            "Rotation": "Sideways (98° tilt)",
            "Moons": "27 known"
        },
        type: "Ice Giant",
        pageUrl: "uranus.html"
    },
    {
        name: "Neptune",
        color: "#4169E1",
        radius: 29,
        distance: 510,
        orbitPeriod: 164.8,
        rotationSpeed: 1.6,
        description: "The eighth and farthest known planet from the Sun, a windy ice giant.",
        facts: {
            "Type": "Ice Giant",
            "Diameter": "49,528 km",
            "Orbit Period": "165 Earth years",
            "Winds": "Up to 2,100 km/h",
            "Moons": "14 known"
        },
        type: "Ice Giant",
        pageUrl: "neptune.html"
    }
];

// ==========================================
// GLOBAL STATE VARIABLES
// ==========================================
let animationId = null;
let isAnimating = true;
let speedMultiplier = 1;
let sizeMultiplier = 1;
let distanceMultiplier = 1;
let showOrbits = true;
let showLabels = true;
let selectedPlanet = null;
let time = 0;

// ==========================================
// DOM ELEMENT REFERENCES
// ==========================================
const planetContainer = document.getElementById('planet-container');
const speedControl = document.getElementById('speed-control');
const speedValue = document.getElementById('speed-value');
const sizeControl = document.getElementById('size-control');
const sizeValue = document.getElementById('size-value');
const distanceControl = document.getElementById('distance-control');
const distanceValue = document.getElementById('distance-value');
const playPauseBtn = document.getElementById('play-pause');
const resetViewBtn = document.getElementById('reset-view');
const toggleOrbitsBtn = document.getElementById('toggle-orbits');
const toggleLabelsBtn = document.getElementById('toggle-labels');
const planetInfoDiv = document.getElementById('planet-info');
const defaultInfo = document.querySelector('.default-info');
const homeBtn = document.getElementById('home-btn');
const exploreSection = document.getElementById('explore');
const scrollTopBtn = document.getElementById('scroll-top');

// ==========================================
// INITIALIZATION
// ==========================================
function initSolarSystem() {
    console.log("Initializing Solar System...");
    
    if (!planetContainer) {
        console.log("Not on main page, skipping initialization");
        return;
    }
    
    planets.forEach((planet, index) => {
        createPlanetElement(planet, index);
    });
    
    setupEventListeners();
    
    animate();
    
    updateOrbitsVisibility();
    updateLabelsVisibility();
    
    setTimeout(() => {
        selectPlanet(planets[2], 2);
    }, 500);
    
    console.log("Solar System initialized successfully!");
}

// ==========================================
// CREATE PLANET ELEMENT
// ==========================================
function createPlanetElement(planet, index) {
    const planetDiv = document.createElement('div');
    planetDiv.className = 'planet';
    planetDiv.dataset.index = index;
    planetDiv.dataset.name = planet.name.toLowerCase();
    
    updatePlanetPosition(planetDiv, planet, index);
    
    const label = document.createElement('div');
    label.className = 'planet-label';
    label.textContent = planet.name;
    label.style.opacity = showLabels ? '1' : '0';
    planetDiv.appendChild(label);
    
    planetDiv.addEventListener('click', (e) => {
        e.stopPropagation();
        selectPlanet(planet, index);
    });
    
    planetDiv.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        window.location.href = planet.pageUrl;
    });
    
    planetContainer.appendChild(planetDiv);
}

// ==========================================
// UPDATE PLANET POSITION
// ==========================================
function updatePlanetPosition(planetElement, planet, index) {
    const angle = (time / planet.orbitPeriod) * Math.PI * 2;
    const x = Math.cos(angle) * planet.distance * distanceMultiplier;
    const y = Math.sin(angle) * planet.distance * distanceMultiplier * 0.6;
    
    planetElement.style.left = `calc(50% + ${x}px)`;
    planetElement.style.top = `calc(50% + ${y}px)`;
    
    const currentRadius = planet.radius * sizeMultiplier;
    planetElement.style.width = `${currentRadius}px`;
    planetElement.style.height = `${currentRadius}px`;
    
    const darkerColor = darkenColor(planet.color, 0.3);
    planetElement.style.background = `radial-gradient(circle at 30% 30%, ${planet.color}, ${darkerColor})`;
    planetElement.style.boxShadow = `inset -5px -5px 10px rgba(0,0,0,0.5), 0 0 10px ${planet.color}`;
    
    const rotation = time * planet.rotationSpeed * speedMultiplier * 10;
    planetElement.style.transform = `translate(-50%, -50%) rotate(${rotation}deg)`;
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================
function darkenColor(color, factor) {
    if (color.startsWith('#')) {
        let r = parseInt(color.slice(1, 3), 16);
        let g = parseInt(color.slice(3, 5), 16);
        let b = parseInt(color.slice(5, 7), 16);
        
        r = Math.floor(r * factor);
        g = Math.floor(g * factor);
        b = Math.floor(b * factor);
        
        return `rgb(${r}, ${g}, ${b})`;
    }
    return color;
}

function selectPlanet(planet, index) {
    console.log(`Selected planet: ${planet.name}`);
    
    document.querySelectorAll('.planet').forEach(p => {
        p.classList.remove('selected');
    });
    
    const planetElement = document.querySelector(`.planet[data-index="${index}"]`);
    if (planetElement) {
        planetElement.classList.add('selected');
    }
    
    selectedPlanet = planet;
    
    if (defaultInfo) {
        defaultInfo.style.display = 'none';
    }
    
    if (planetInfoDiv) {
        planetInfoDiv.innerHTML = generatePlanetInfoHTML(planet);
        planetInfoDiv.classList.add('active');
    }
}

function generatePlanetInfoHTML(planet) {
    let factsHTML = '';
    for (const [key, value] of Object.entries(planet.facts)) {
        factsHTML += `
            <div class="detail-item">
                <div class="detail-label">${key}</div>
                <div class="detail-value">${value}</div>
            </div>
        `;
    }
    
    return `
        <h3 class="planet-name">${planet.name}</h3>
        <p class="planet-description">${planet.description}</p>
        <div class="planet-details">
            ${factsHTML}
        </div>
        <div style="margin-top: 20px; padding: 15px; background: rgba(30, 30, 70, 0.6); border-radius: 8px; border-left: 4px solid ${planet.color};">
            <div class="detail-label">Position in Solar System</div>
            <div class="detail-value">${getPlanetPosition(planet.name)} from the Sun</div>
        </div>
        <a href="${planet.pageUrl}" class="btn" style="margin-top: 20px; text-decoration: none; display: inline-flex;">
            <i class="fas fa-external-link-alt"></i> Learn More About ${planet.name}
        </a>
    `;
}

function getPlanetPosition(planetName) {
    const positions = {
        "Mercury": "1st (closest)",
        "Venus": "2nd",
        "Earth": "3rd",
        "Mars": "4th",
        "Jupiter": "5th",
        "Saturn": "6th",
        "Uranus": "7th",
        "Neptune": "8th (farthest)"
    };
    return positions[planetName] || "Unknown";
}

// ==========================================
// HOME BUTTON FUNCTIONALITY
// ==========================================
function setupHomeButton() {
    if (homeBtn && exploreSection) {
        homeBtn.addEventListener('click', function(e) {
            // Only prevent default if we're already on index.html
            // This allows the link to work normally if on another page
            if (window.location.pathname.includes('index.html') || window.location.pathname === '/' || window.location.pathname === '') {
                e.preventDefault();
                
                exploreSection.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'start' 
                });
                
                exploreSection.classList.add('section-highlight');
                
                setTimeout(() => {
                    exploreSection.classList.remove('section-highlight');
                }, 2000);
                
                console.log("Scrolled to Explore Each Planet section");
            }
        });
    }
}

// ==========================================
// EVENT LISTENERS
// ==========================================
function setupEventListeners() {
    // Home Button
    setupHomeButton();
    
    // Speed Control
    if (speedControl) {
        speedControl.addEventListener('input', function() {
            const value = parseInt(this.value);
            speedMultiplier = value / 50;
            
            if (speedValue) {
                if (value < 20) speedValue.textContent = "Very Slow";
                else if (value < 40) speedValue.textContent = "Slow";
                else if (value < 60) speedValue.textContent = "Normal";
                else if (value < 80) speedValue.textContent = "Fast";
                else speedValue.textContent = "Very Fast";
            }
        });
    }
    
    // Size Control
    if (sizeControl) {
        sizeControl.addEventListener('input', function() {
            const value = parseInt(this.value);
            sizeMultiplier = value / 100;
            
            if (sizeValue) {
                if (value < 70) sizeValue.textContent = "Small";
                else if (value < 120) sizeValue.textContent = "Normal";
                else sizeValue.textContent = "Large";
            }
        });
    }
    
    // Distance Control (if exists)
    if (distanceControl) {
        distanceControl.addEventListener('input', function() {
            const value = parseInt(this.value);
            distanceMultiplier = value / 100;
            
            if (distanceValue) {
                if (value < 60) distanceValue.textContent = "Compact";
                else if (value < 120) distanceValue.textContent = "Normal";
                else distanceValue.textContent = "Expanded";
            }
            
            updateOrbitSizes();
        });
    }
    
    // Play/Pause
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', function() {
            isAnimating = !isAnimating;
            
            if (isAnimating) {
                this.innerHTML = '<i class="fas fa-pause"></i> <span>Pause</span>';
                animate();
            } else {
                this.innerHTML = '<i class="fas fa-play"></i> <span>Play</span>';
                cancelAnimationFrame(animationId);
            }
        });
    }
    
    // Reset
    if (resetViewBtn) {
        resetViewBtn.addEventListener('click', resetSolarSystem);
    }
    
    // Toggle Orbits
    if (toggleOrbitsBtn) {
        toggleOrbitsBtn.addEventListener('click', function() {
            showOrbits = !showOrbits;
            this.innerHTML = showOrbits ? 
                '<i class="fas fa-circle-notch"></i> <span>Orbits</span>' : 
                '<i class="fas fa-circle"></i> <span>Orbits</span>';
            updateOrbitsVisibility();
        });
    }
    
    // Toggle Labels
    if (toggleLabelsBtn) {
        toggleLabelsBtn.addEventListener('click', function() {
            showLabels = !showLabels;
            this.innerHTML = showLabels ? 
                '<i class="fas fa-tags"></i> <span>Labels</span>' : 
                '<i class="fas fa-tag"></i> <span>Labels</span>';
            updateLabelsVisibility();
        });
    }
    
    // Scroll to Top
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });
        
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    
    // Keyboard Shortcuts
    document.addEventListener('keydown', handleKeyboardShortcuts);
    
    console.log("Event listeners set up successfully!");
}

// ==========================================
// KEYBOARD SHORTCUTS
// ==========================================
function handleKeyboardShortcuts(event) {
    if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
        return;
    }
    
    switch(event.code) {
        case 'Space':
            event.preventDefault();
            if (playPauseBtn) playPauseBtn.click();
            break;
        
        case 'KeyO':
            event.preventDefault();
            if (toggleOrbitsBtn) toggleOrbitsBtn.click();
            break;
        
        case 'KeyL':
            event.preventDefault();
            if (toggleLabelsBtn) toggleLabelsBtn.click();
            break;
        
        case 'KeyR':
            event.preventDefault();
            if (resetViewBtn) resetViewBtn.click();
            break;
        
        case 'KeyH':
            event.preventDefault();
            if (homeBtn) homeBtn.click();
            break;
        
        case 'Digit1':
        case 'Digit2':
        case 'Digit3':
        case 'Digit4':
        case 'Digit5':
        case 'Digit6':
        case 'Digit7':
        case 'Digit8':
            event.preventDefault();
            const planetIndex = parseInt(event.key) - 1;
            if (planetIndex >= 0 && planetIndex < planets.length) {
                selectPlanet(planets[planetIndex], planetIndex);
            }
            break;
        
        case 'ArrowUp':
            event.preventDefault();
            if (speedControl) {
                speedControl.value = Math.min(100, parseInt(speedControl.value) + 10);
                speedControl.dispatchEvent(new Event('input'));
            }
            break;
        
        case 'ArrowDown':
            event.preventDefault();
            if (speedControl) {
                speedControl.value = Math.max(0, parseInt(speedControl.value) - 10);
                speedControl.dispatchEvent(new Event('input'));
            }
            break;
        
        case 'Enter':
            event.preventDefault();
            if (selectedPlanet && selectedPlanet.pageUrl) {
                window.location.href = selectedPlanet.pageUrl;
            }
            break;
    }
}

// ==========================================
// RESET SOLAR SYSTEM
// ==========================================
function resetSolarSystem() {
    console.log("Resetting Solar System...");
    
    if (speedControl) speedControl.value = 50;
    if (sizeControl) sizeControl.value = 100;
    if (distanceControl) distanceControl.value = 100;
    
    speedMultiplier = 1;
    sizeMultiplier = 1;
    distanceMultiplier = 1;
    
    if (speedValue) speedValue.textContent = "Normal";
    if (sizeValue) sizeValue.textContent = "Normal";
    if (distanceValue) distanceValue.textContent = "Normal";
    
    time = 0;
    
    showOrbits = true;
    showLabels = true;
    
    if (toggleOrbitsBtn) {
        toggleOrbitsBtn.innerHTML = '<i class="fas fa-circle-notch"></i> <span>Orbits</span>';
    }
    if (toggleLabelsBtn) {
        toggleLabelsBtn.innerHTML = '<i class="fas fa-tags"></i> <span>Labels</span>';
    }
    
    updateOrbitSizes();
    updateOrbitsVisibility();
    updateLabelsVisibility();
    
    document.querySelectorAll('.planet').forEach(p => {
        p.classList.remove('selected');
    });
    
    selectedPlanet = null;
    
    if (defaultInfo) {
        defaultInfo.style.display = 'block';
    }
    if (planetInfoDiv) {
        planetInfoDiv.classList.remove('active');
        planetInfoDiv.innerHTML = '';
    }
    
    if (!isAnimating) {
        isAnimating = true;
        if (playPauseBtn) {
            playPauseBtn.innerHTML = '<i class="fas fa-pause"></i> <span>Pause</span>';
        }
        animate();
    }
    
    // Scroll back to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    console.log("Solar System reset complete!");
}

// ==========================================
// UPDATE FUNCTIONS
// ==========================================
function updateOrbitSizes() {
    const orbits = document.querySelectorAll('.orbit');
    const baseSizes = [200, 280, 360, 440, 580, 740, 880, 1020];
    
    orbits.forEach((orbit, index) => {
        if (index < baseSizes.length) {
            const newSize = baseSizes[index] * distanceMultiplier;
            orbit.style.width = `${newSize}px`;
            orbit.style.height = `${newSize}px`;
        }
    });
}

function updateOrbitsVisibility() {
    const orbits = document.querySelectorAll('.orbit');
    orbits.forEach(orbit => {
        orbit.style.display = showOrbits ? 'block' : 'none';
    });
}

function updateLabelsVisibility() {
    const labels = document.querySelectorAll('.planet-label');
    labels.forEach(label => {
        label.style.opacity = showLabels ? '1' : '0';
    });
}

// ==========================================
// ANIMATION LOOP
// ==========================================
function animate() {
    if (isAnimating) {
        time += 0.01 * speedMultiplier;
        
        document.querySelectorAll('.planet').forEach(planetElement => {
            const index = parseInt(planetElement.dataset.index);
            const planet = planets[index];
            updatePlanetPosition(planetElement, planet, index);
        });
        
        animationId = requestAnimationFrame(animate);
    }
}

// ==========================================
// WINDOW RESIZE
// ==========================================
function handleResize() {
    const container = document.querySelector('.solar-system-container');
    if (!container) return;
    
    const containerWidth = container.offsetWidth;
    
    if (containerWidth < 500) {
        distanceMultiplier = Math.min(distanceMultiplier, 0.6);
    } else if (containerWidth < 700) {
        distanceMultiplier = Math.min(distanceMultiplier, 0.8);
    }
    
    updateOrbitSizes();
}

let resizeTimeout;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(handleResize, 250);
});

// ==========================================
// DOCUMENT READY
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM Content Loaded - Starting Solar System App");
    
    initSolarSystem();
    handleResize();
});

// ==========================================
// CONSOLE WELCOME
// ==========================================
console.log(`
╔═══════════════════════════════════════════════════════╗
║           INTERACTIVE SOLAR SYSTEM APP                ║
║               Created by eungobs                      ║
╠═══════════════════════════════════════════════════════╣
║  Keyboard Shortcuts:                                  ║
║  • Space      - Play/Pause animation                  ║
║  • 1-8        - Select planet (Mercury to Neptune)    ║
║  • O          - Toggle orbit lines                    ║
║  • L          - Toggle planet labels                  ║
║  • R          - Reset all settings                    ║
║  • H          - Scroll to Explore section (Home)      ║
║  • ↑/↓        - Increase/Decrease speed               ║
║  • Enter      - Go to selected planet page            ║
║                                                       ║
║  Home Button: Scrolls to "Explore Each Planet"        ║
╚═══════════════════════════════════════════════════════╝
`);