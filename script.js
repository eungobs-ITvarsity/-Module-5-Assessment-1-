// Solar System Data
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
        type: "Terrestrial"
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
        type: "Terrestrial"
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
        type: "Terrestrial"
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
        type: "Terrestrial"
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
        type: "Gas Giant"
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
        type: "Gas Giant"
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
        type: "Ice Giant"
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
        type: "Ice Giant"
    }
];

// Global variables
let animationId = null;
let isAnimating = true;
let speedMultiplier = 1;
let sizeMultiplier = 1;
let distanceMultiplier = 1;
let showOrbits = true;
let showLabels = true;
let selectedPlanet = null;
let time = 0;

// DOM Elements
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
const planetsGrid = document.querySelector('.planets-grid');

// Initialize the solar system
function initSolarSystem() {
    // Create planet elements in the solar system
    planets.forEach((planet, index) => {
        createPlanetElement(planet, index);
    });
    
    // Create planet cards in the details panel
    createPlanetCards();
    
    // Set up event listeners
    setupEventListeners();
    
    // Start animation
    animate();
    
    // Show orbits by default
    updateOrbitsVisibility();
    
    // Select Earth by default
    setTimeout(() => {
        selectPlanet(planets[2], 2); // Earth is at index 2
    }, 500);
}

// Create a planet element in the solar system visualization
function createPlanetElement(planet, index) {
    const planetDiv = document.createElement('div');
    planetDiv.className = 'planet';
    planetDiv.dataset.index = index;
    planetDiv.dataset.name = planet.name.toLowerCase();
    
    // Set position and size
    updatePlanetPosition(planetDiv, planet, index);
    
    // Add label
    const label = document.createElement('div');
    label.className = 'planet-label';
    label.textContent = planet.name;
    label.style.opacity = showLabels ? '1' : '0';
    planetDiv.appendChild(label);
    
    // Add click event
    planetDiv.addEventListener('click', () => selectPlanet(planet, index));
    
    planetContainer.appendChild(planetDiv);
}

// Create planet cards in the details panel
function createPlanetCards() {
    planets.forEach((planet, index) => {
        const planetCard = document.createElement('div');
        planetCard.className = 'planet-card';
        planetCard.dataset.index = index;
        
        // Determine icon text (first letter or first 2 letters for clarity)
        let iconText = planet.name.substring(0, 2);
        if (planet.name === "Earth") iconText = "Ea";
        if (planet.name === "Uranus") iconText = "Ur";
        
        planetCard.innerHTML = `
            <div class="planet-icon" style="background: radial-gradient(circle at 30% 30%, ${planet.color}, ${darkenColor(planet.color, 0.3)});">
                ${iconText}
            </div>
            <h4>${planet.name}</h4>
            <p>${getPlanetTagline(planet.name)}</p>
            <div class="planet-type">${planet.type}</div>
        `;
        
        planetCard.addEventListener('click', () => {
            selectPlanet(planet, index);
            // Scroll to top of info panel
            document.querySelector('.info-panel').scrollIntoView({ behavior: 'smooth' });
        });
        
        planetsGrid.appendChild(planetCard);
    });
}

// Get a tagline for each planet
function getPlanetTagline(planetName) {
    const taglines = {
        "Mercury": "Swift Messenger",
        "Venus": "Morning Star",
        "Earth": "Blue Marble",
        "Mars": "Red Planet",
        "Jupiter": "King of Planets",
        "Saturn": "Lord of the Rings",
        "Uranus": "Sideways Planet",
        "Neptune": "Windy Giant"
    };
    return taglines[planetName] || "Planet";
}

// Update planet position based on orbit
function updatePlanetPosition(planetElement, planet, index) {
    const angle = time / planet.orbitPeriod * Math.PI * 2;
    const x = Math.cos(angle) * planet.distance * distanceMultiplier;
    const y = Math.sin(angle) * planet.distance * distanceMultiplier * 0.6; // Elliptical factor
    
    // Apply styles
    planetElement.style.left = `calc(50% + ${x}px)`;
    planetElement.style.top = `calc(50% + ${y}px)`;
    planetElement.style.width = `${planet.radius * sizeMultiplier}px`;
    planetElement.style.height = `${planet.radius * sizeMultiplier}px`;
    planetElement.style.background = `radial-gradient(circle at 30% 30%, ${planet.color}, ${darkenColor(planet.color, 0.3)})`;
    planetElement.style.boxShadow = `inset -5px -5px 10px rgba(0,0,0,0.5), 0 0 10px ${planet.color}`;
    
    // Rotate the planet
    const rotation = time * planet.rotationSpeed * speedMultiplier * 10;
    planetElement.style.transform = `translate(-50%, -50%) rotate(${rotation}deg)`;
}

// Darken a color
function darkenColor(color, factor) {
    // Simple color darkening for gradients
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

// Select a planet to show information
function selectPlanet(planet, index) {
    // Remove selected class from all planets
    document.querySelectorAll('.planet').forEach(p => {
        p.classList.remove('selected');
    });
    
    // Remove selected class from all planet cards
    document.querySelectorAll('.planet-card').forEach(card => {
        card.classList.remove('selected-card');
    });
    
    // Add selected class to clicked planet
    const planetElement = document.querySelector(`.planet[data-index="${index}"]`);
    if (planetElement) {
        planetElement.classList.add('selected');
    }
    
    // Add selected class to corresponding planet card
    const planetCard = document.querySelector(`.planet-card[data-index="${index}"]`);
    if (planetCard) {
        planetCard.classList.add('selected-card');
    }
    
    // Update selected planet
    selectedPlanet = planet;
    
    // Hide default info and show planet info
    defaultInfo.style.display = 'none';
    planetInfoDiv.innerHTML = generatePlanetInfoHTML(planet);
    planetInfoDiv.classList.add('active');
}

// Generate HTML for planet information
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
    `;
}

// Get planet position description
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
    return positions[planetName];
}

// Setup event listeners for controls
function setupEventListeners() {
    // Speed control
    speedControl.addEventListener('input', function() {
        const value = parseInt(this.value);
        speedMultiplier = value / 50; // Normalized to 1 at 50
        
        // Update label
        if (value < 20) speedValue.textContent = "Very Slow";
        else if (value < 40) speedValue.textContent = "Slow";
        else if (value < 60) speedValue.textContent = "Normal";
        else if (value < 80) speedValue.textContent = "Fast";
        else speedValue.textContent = "Very Fast";
    });
    
    // Size control
    sizeControl.addEventListener('input', function() {
        const value = parseInt(this.value);
        sizeMultiplier = value / 100; // Normalized to 1 at 100
        
        // Update label
        if (value < 40) sizeValue.textContent = "Small";
        else if (value < 70) sizeValue.textContent = "Medium";
        else if (value < 120) sizeValue.textContent = "Normal";
        else if (value < 160) sizeValue.textContent = "Large";
        else sizeValue.textContent = "Very Large";
        
        // Update orbit sizes
        updateOrbitSizes();
    });
    
    // Distance control
    distanceControl.addEventListener('input', function() {
        const value = parseInt(this.value);
        distanceMultiplier = value / 100; // Normalized to 1 at 100
        
        // Update label
        if (value < 60) distanceValue.textContent = "Compact";
        else if (value < 90) distanceValue.textContent = "Normal";
        else if (value < 120) distanceValue.textContent = "Expanded";
        else distanceValue.textContent = "Very Expanded";
        
        // Update orbit sizes
        updateOrbitSizes();
    });
    
    // Play/Pause button for solar system animation
    playPauseBtn.addEventListener('click', function() {
        isAnimating = !isAnimating;
        
        if (isAnimating) {
            this.innerHTML = '<i class="fas fa-pause"></i> Pause';
            animate();
        } else {
            this.innerHTML = '<i class="fas fa-play"></i> Play';
            cancelAnimationFrame(animationId);
        }
    });
    
    // Reset view button
    resetViewBtn.addEventListener('click', function() {
        // Reset controls
        speedControl.value = 50;
        sizeControl.value = 100;
        distanceControl.value = 100;
        speedMultiplier = 1;
        sizeMultiplier = 1;
        distanceMultiplier = 1;
        speedValue.textContent = "Normal";
        sizeValue.textContent = "Normal";
        distanceValue.textContent = "Normal";
        
        // Reset time
        time = 0;
        
        // Update orbits
        updateOrbitSizes();
        updateOrbitsVisibility();
        updateLabelsVisibility();
        
        // Deselect planet
        if (selectedPlanet) {
            document.querySelectorAll('.planet').forEach(p => {
                p.classList.remove('selected');
            });
            document.querySelectorAll('.planet-card').forEach(card => {
                card.classList.remove('selected-card');
            });
            selectedPlanet = null;
            defaultInfo.style.display = 'block';
            planetInfoDiv.classList.remove('active');
        }
    });
    
    // Toggle orbits button
    toggleOrbitsBtn.addEventListener('click', function() {
        showOrbits = !showOrbits;
        this.innerHTML = showOrbits ? 
            '<i class="fas fa-circle"></i> Hide Orbits' : 
            '<i class="fas fa-circle"></i> Show Orbits';
        updateOrbitsVisibility();
    });
    
    // Toggle labels button
    toggleLabelsBtn.addEventListener('click', function() {
        showLabels = !showLabels;
        this.innerHTML = showLabels ? 
            '<i class="fas fa-tag"></i> Hide Labels' : 
            '<i class="fas fa-tag"></i> Show Labels';
        updateLabelsVisibility();
    });
}

// Update orbit sizes based on multipliers
function updateOrbitSizes() {
    const orbits = document.querySelectorAll('.orbit');
    const baseSizes = [200, 280, 360, 440, 580, 740, 880, 1020];
    
    orbits.forEach((orbit, index) => {
        const baseSize = baseSizes[index];
        const newSize = baseSize * distanceMultiplier;
        
        orbit.style.width = `${newSize}px`;
        orbit.style.height = `${newSize}px`;
    });
}

// Update orbit visibility
function updateOrbitsVisibility() {
    const orbits = document.querySelectorAll('.orbit');
    orbits.forEach(orbit => {
        orbit.style.display = showOrbits ? 'block' : 'none';
    });
}

// Update planet labels visibility
function updateLabelsVisibility() {
    const labels = document.querySelectorAll('.planet-label');
    labels.forEach(label => {
        label.style.opacity = showLabels ? '1' : '0';
    });
}

// Animation loop
function animate() {
    if (isAnimating) {
        time += 0.01 * speedMultiplier;
        
        // Update all planets
        document.querySelectorAll('.planet').forEach(planetElement => {
            const index = parseInt(planetElement.dataset.index);
            const planet = planets[index];
            updatePlanetPosition(planetElement, planet, index);
        });
        
        animationId = requestAnimationFrame(animate);
    }
}

// Initialize when page loads
window.addEventListener('DOMContentLoaded', initSolarSystem);

// Add keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Space bar to play/pause solar system animation
    if (event.code === 'Space') {
        event.preventDefault();
        playPauseBtn.click();
    }
    
    // Number keys 1-8 to select planets
    const keyNum = parseInt(event.key);
    if (keyNum >= 1 && keyNum <= 8) {
        event.preventDefault();
        selectPlanet(planets[keyNum - 1], keyNum - 1);
    }
    
    // O key to toggle orbits
    if (event.code === 'KeyO') {
        event.preventDefault();
        toggleOrbitsBtn.click();
    }
    
    // L key to toggle labels
    if (event.code === 'KeyL') {
        event.preventDefault();
        toggleLabelsBtn.click();
    }
});