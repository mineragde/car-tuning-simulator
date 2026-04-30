/**
 * Car Tuning Simulator
 * Main controller for the interactive tuning interface
 */

class CarTuningSimulator {
    constructor() {
        this.physics = new CarPhysics();
        this.setupElements();
        this.setupEventListeners();
        this.loadConfiguration();
        this.updateMetrics();
    }

    /**
     * Set up DOM element references
     */
    setupElements() {
        // Car customization
        this.carPreview = document.getElementById('carPreview');
        this.carName = document.getElementById('carName');
        this.carColor = document.getElementById('carColor');
        this.colorValue = document.getElementById('colorValue');

        // Engine controls
        this.power = document.getElementById('power');
        this.powerValue = document.getElementById('powerValue');
        this.torque = document.getElementById('torque');
        this.torqueValue = document.getElementById('torqueValue');
        this.cylinders = document.getElementById('cylinders');

        // Transmission
        this.transmission = document.getElementById('transmission');
        this.gearRatio = document.getElementById('gearRatio');
        this.gearRatioValue = document.getElementById('gearRatioValue');

        // Suspension
        this.suspension = document.getElementById('suspension');
        this.suspensionValue = document.getElementById('suspensionValue');
        this.groundClearance = document.getElementById('groundClearance');
        this.groundClearanceValue = document.getElementById('groundClearanceValue');

        // Aerodynamics
        this.spoiler = document.getElementById('spoiler');
        this.spoilerValue = document.getElementById('spoilerValue');
        this.dragCoefficient = document.getElementById('dragCoefficient');
        this.dragCoefficientValue = document.getElementById('dragCoefficientValue');

        // Tires & Weight
        this.tireSize = document.getElementById('tireSize');
        this.tireGrip = document.getElementById('tireGrip');
        this.tireGripValue = document.getElementById('tireGripValue');
        this.weight = document.getElementById('weight');
        this.weightValue = document.getElementById('weightValue');

        // Metrics displays
        this.topSpeedDisplay = document.getElementById('topSpeed');
        this.accelerationDisplay = document.getElementById('acceleration');
        this.powerToWeightDisplay = document.getElementById('powerToWeight');
        this.handlingDisplay = document.getElementById('handling');
        this.efficiencyDisplay = document.getElementById('efficiency');
        this.overallRatingDisplay = document.getElementById('overallRating');

        // Buttons
        this.resetBtn = document.getElementById('resetBtn');
        this.shareBtn = document.getElementById('shareBtn');
    }

    /**
     * Set up event listeners for all controls
     */
    setupEventListeners() {
        // Car customization
        this.carName.addEventListener('input', () => this.saveConfiguration());
        this.carColor.addEventListener('change', (e) => {
            this.updateCarColor(e.target.value);
            this.colorValue.textContent = e.target.value.toUpperCase();
            this.saveConfiguration();
        });

        // Engine
        this.power.addEventListener('input', (e) => {
            this.powerValue.textContent = e.target.value;
            this.updateMetrics();
            this.saveConfiguration();
        });
        this.torque.addEventListener('input', (e) => {
            this.torqueValue.textContent = e.target.value;
            this.updateMetrics();
            this.saveConfiguration();
        });
        this.cylinders.addEventListener('change', () => {
            this.updateMetrics();
            this.saveConfiguration();
        });

        // Transmission
        this.transmission.addEventListener('change', () => {
            this.updateMetrics();
            this.saveConfiguration();
        });
        this.gearRatio.addEventListener('input', (e) => {
            this.gearRatioValue.textContent = e.target.value;
            this.updateMetrics();
            this.saveConfiguration();
        });

        // Suspension
        this.suspension.addEventListener('input', (e) => {
            this.suspensionValue.textContent = e.target.value;
            this.updateMetrics();
            this.saveConfiguration();
        });
        this.groundClearance.addEventListener('input', (e) => {
            this.groundClearanceValue.textContent = e.target.value;
            this.updateMetrics();
            this.saveConfiguration();
        });

        // Aerodynamics
        this.spoiler.addEventListener('input', (e) => {
            this.spoilerValue.textContent = e.target.value;
            this.updateMetrics();
            this.saveConfiguration();
        });
        this.dragCoefficient.addEventListener('input', (e) => {
            this.dragCoefficientValue.textContent = e.target.value;
            this.updateMetrics();
            this.saveConfiguration();
        });

        // Tires & Weight
        this.tireSize.addEventListener('change', () => {
            this.updateMetrics();
            this.saveConfiguration();
        });
        this.tireGrip.addEventListener('input', (e) => {
            this.tireGripValue.textContent = e.target.value;
            this.updateMetrics();
            this.saveConfiguration();
        });
        this.weight.addEventListener('input', (e) => {
            this.weightValue.textContent = e.target.value;
            this.updateMetrics();
            this.saveConfiguration();
        });

        // Buttons
        this.resetBtn.addEventListener('click', () => this.resetToDefaults());
        this.shareBtn.addEventListener('click', () => this.shareConfiguration());
    }

    /**
     * Update car color in preview
     */
    updateCarColor(color) {
        const carBody = this.carPreview.querySelector('.car-body');
        carBody.style.background = `linear-gradient(180deg, ${color} 0%, ${this.darkenColor(color)} 100%)`;
    }

    /**
     * Darken a color for gradient effect
     */
    darkenColor(color) {
        const num = parseInt(color.replace(/"#"/g, ""), 16);
        const amt = 30;
        const usePound = true;
        return (usePound ? "#" : "") + String("000000" + Math.max(0, num - amt).toString(16)).slice(-6);
    }

    /**
     * Update all performance metrics
     */
    updateMetrics() {
        const power = parseInt(this.power.value);
        const torque = parseInt(this.torque.value);
        const weight = parseInt(this.weight.value);
        const gearRatio = parseFloat(this.gearRatio.value);
        const transmission = this.transmission.value;
        const dragCoefficient = parseFloat(this.dragCoefficient.value);
        const suspension = parseInt(this.suspension.value);
        const tireGrip = parseFloat(this.tireGrip.value);
        const groundClearance = parseInt(this.groundClearance.value);

        // Calculate metrics
        const topSpeed = this.physics.calculateTopSpeed(power, dragCoefficient, weight);
        const acceleration = this.physics.calculateAcceleration(power, torque, weight, gearRatio, transmission);
        const powerToWeight = this.physics.calculatePowerToWeight(power, weight);
        const handling = this.physics.calculateHandling(suspension, tireGrip, weight, groundClearance);
        const efficiency = this.physics.calculateEfficiency(power, weight, dragCoefficient);
        const overallRating = this.physics.calculateOverallRating(topSpeed, acceleration, handling, efficiency);

        // Update displays
        this.topSpeedDisplay.textContent = Math.round(topSpeed);
        this.accelerationDisplay.textContent = acceleration;
        this.powerToWeightDisplay.textContent = powerToWeight;
        this.handlingDisplay.textContent = Math.round(handling * 10) / 10;
        this.efficiencyDisplay.textContent = Math.round(efficiency * 10) / 10;
        this.overallRatingDisplay.textContent = Math.round(overallRating * 10) / 10;

        // Add update animation
        this.addUpdateAnimation();
    }

    /**
     * Add pulse animation to metric cards
     */
    addUpdateAnimation() {
        const cards = document.querySelectorAll('.metric-card');
        cards.forEach(card => {
            card.classList.remove('updated');
            // Trigger reflow to restart animation
            void card.offsetWidth;
            card.classList.add('updated');
        });
    }

    /**
     * Save configuration to localStorage
     */
    saveConfiguration() {
        const config = {
            carName: this.carName.value,
            carColor: this.carColor.value,
            power: this.power.value,
            torque: this.torque.value,
            cylinders: this.cylinders.value,
            transmission: this.transmission.value,
            gearRatio: this.gearRatio.value,
            suspension: this.suspension.value,
            groundClearance: this.groundClearance.value,
            spoiler: this.spoiler.value,
            dragCoefficient: this.dragCoefficient.value,
            tireSize: this.tireSize.value,
            tireGrip: this.tireGrip.value,
            weight: this.weight.value
        };
        localStorage.setItem('carConfig', JSON.stringify(config));
    }

    /**
     * Load configuration from localStorage
     */
    loadConfiguration() {
        const saved = localStorage.getItem('carConfig');
        if (saved) {
            const config = JSON.parse(saved);
            this.carName.value = config.carName || 'My Car';
            this.carColor.value = config.carColor || '#e74c3c';
            this.updateCarColor(this.carColor.value);
            this.colorValue.textContent = this.carColor.value.toUpperCase();
            this.power.value = config.power || 150;
            this.powerValue.textContent = this.power.value;
            this.torque.value = config.torque || 200;
            this.torqueValue.textContent = this.torque.value;
            this.cylinders.value = config.cylinders || 4;
            this.transmission.value = config.transmission || 'automatic';
            this.gearRatio.value = config.gearRatio || 3.5;
            this.gearRatioValue.textContent = this.gearRatio.value;
            this.suspension.value = config.suspension || 5;
            this.suspensionValue.textContent = this.suspension.value;
            this.groundClearance.value = config.groundClearance || 15;
            this.groundClearanceValue.textContent = this.groundClearance.value;
            this.spoiler.value = config.spoiler || 3;
            this.spoilerValue.textContent = this.spoiler.value;
            this.dragCoefficient.value = config.dragCoefficient || 0.30;
            this.dragCoefficientValue.textContent = this.dragCoefficient.value;
            this.tireSize.value = config.tireSize || 17;
            this.tireGrip.value = config.tireGrip || 0.9;
            this.tireGripValue.textContent = this.tireGrip.value;
            this.weight.value = config.weight || 1200;
            this.weightValue.textContent = this.weight.value;
        }
    }

    /**
     * Reset to default configuration
     */
    resetToDefaults() {
        if (confirm('Are you sure you want to reset to default settings?')) {
            localStorage.removeItem('carConfig');
            location.reload();
        }
    }

    /**
     * Share configuration via URL
     */
    shareConfiguration() {
        const config = {
            name: this.carName.value,
            color: this.carColor.value.substring(1),
            pw: this.power.value,
            tr: this.torque.value,
            cy: this.cylinders.value,
            tm: this.transmission.value,
            gr: this.gearRatio.value,
            su: this.suspension.value,
            gc: this.groundClearance.value,
            sp: this.spoiler.value,
            dc: this.dragCoefficient.value,
            ts: this.tireSize.value,
            tg: this.tireGrip.value,
            wt: this.weight.value
        };
        
        const queryString = new URLSearchParams(config).toString();
        const shareUrl = `${window.location.origin}${window.location.pathname}?${queryString}`;
        
        // Copy to clipboard
        navigator.clipboard.writeText(shareUrl).then(() => {
            alert('Configuration link copied to clipboard!\n' + shareUrl);
        }).catch(() => {
            // Fallback if clipboard API not available
            const textArea = document.createElement('textarea');
            textArea.value = shareUrl;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            alert('Configuration link copied to clipboard!');
        });
    }

    /**
     * Load configuration from URL parameters
     */
    loadFromURL() {
        const params = new URLSearchParams(window.location.search);
        if (params.has('pw')) {
            this.carName.value = params.get('name') || 'Shared Car';
            this.carColor.value = '#' + (params.get('color') || 'e74c3c');
            this.updateCarColor(this.carColor.value);
            this.colorValue.textContent = this.carColor.value.toUpperCase();
            this.power.value = params.get('pw');
            this.powerValue.textContent = this.power.value;
            this.torque.value = params.get('tr');
            this.torqueValue.textContent = this.torque.value;
            this.cylinders.value = params.get('cy');
            this.transmission.value = params.get('tm');
            this.gearRatio.value = params.get('gr');
            this.gearRatioValue.textContent = this.gearRatio.value;
            this.suspension.value = params.get('su');
            this.suspensionValue.textContent = this.suspension.value;
            this.groundClearance.value = params.get('gc');
            this.groundClearanceValue.textContent = this.groundClearance.value;
            this.spoiler.value = params.get('sp');
            this.spoilerValue.textContent = this.spoiler.value;
            this.dragCoefficient.value = params.get('dc');
            this.dragCoefficientValue.textContent = this.dragCoefficient.value;
            this.tireSize.value = params.get('ts');
            this.tireGrip.value = params.get('tg');
            this.tireGripValue.textContent = this.tireGrip.value;
            this.weight.value = params.get('wt');
            this.weightValue.textContent = this.weight.value;
            this.updateMetrics();
        }
    }
}

// Initialize simulator when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        const simulator = new CarTuningSimulator();
        simulator.loadFromURL();
    });
} else {
    const simulator = new CarTuningSimulator();
    simulator.loadFromURL();
}