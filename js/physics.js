/**
 * Car Physics Engine
 * Calculates realistic performance metrics based on car specifications
 */

class CarPhysics {
    constructor() {
        this.gravityAcceleration = 9.81; // m/s²
        this.airDensity = 1.225; // kg/m³
        this.dragArea = 2.2; // m² (typical frontal area)
    }

    /**
     * Calculate top speed based on power and drag
     * Formula: TopSpeed = sqrt(Power / Drag)
     */
    calculateTopSpeed(powerHP, dragCoefficient, weight) {
        // Convert HP to Watts (1 HP = 745.7 W)
        const powerW = powerHP * 745.7;
        
        // Drag force at top speed: F = 0.5 * rho * Cd * A * v²
        // At top speed: Power = Drag Force * Speed
        // So: v³ = Power / (0.5 * rho * Cd * A)
        
        const dragForce = 0.5 * this.airDensity * dragCoefficient * this.dragArea;
        const topSpeedMS = Math.cbrt(powerW / dragForce);
        const topSpeedKMH = topSpeedMS * 3.6;
        
        // Add rolling resistance factor
        const rollingResistance = 0.015; // typical coefficient
        const resistance = weight * this.gravityAcceleration * rollingResistance;
        
        // Adjust for resistance
        const adjustedPower = powerW - (resistance * topSpeedMS);
        if (adjustedPower > 0) {
            return topSpeedKMH * 0.95; // Apply 95% factor for realism
        }
        return topSpeedKMH;
    }

    /**
     * Calculate 0-100 km/h acceleration time
     * Uses average power delivery and mass
     * Formula: Based on torque and weight
     */
    calculateAcceleration(powerHP, torqueNm, weight, gearRatio, transmission) {
        // Convert to SI units
        const powerW = powerHP * 745.7;
        const weightKg = weight;
        
        // Transmission efficiency factor
        let transmissionEfficiency = 0.85; // manual
        if (transmission === 'automatic') {
            transmissionEfficiency = 0.80; // automatic loses more power
        } else if (transmission === 'cvt') {
            transmissionEfficiency = 0.82; // CVT
        }
        
        // Effective torque at wheels
        const effectiveTorque = torqueNm * gearRatio * transmissionEfficiency;
        
        // Wheel radius (approximate from tire size)
        const wheelRadius = 0.35; // meters
        
        // Force at wheels
        const forceAtWheels = effectiveTorque / wheelRadius;
        
        // Average acceleration (considering power curve)
        // 0-100 km/h (0-27.78 m/s) requires constant recalculation
        // Simplified: use average power delivery
        
        const averagePower = powerW * 0.7; // average during acceleration
        
        // Calculate using work-energy theorem
        // Work = Change in KE = 0.5 * m * v²
        const targetVelocity = 100 / 3.6; // 100 km/h in m/s
        const kineticEnergy = 0.5 * weightKg * targetVelocity * targetVelocity;
        
        // Account for drag during acceleration
        let averageDragForce = 0;
        for (let i = 0; i <= targetVelocity; i += 2) {
            const dragAtSpeed = 0.5 * this.airDensity * 0.30 * this.dragArea * i * i;
            averageDragForce += dragAtSpeed;
        }
        averageDragForce /= (targetVelocity / 2);
        
        // Total energy needed
        const rollingResistance = weightKg * this.gravityAcceleration * 0.015 * 100 / 3.6;
        const totalEnergy = kineticEnergy + averageDragForce + rollingResistance;
        
        // Time = Work / Power
        let accelerationTime = totalEnergy / averagePower;
        
        // Add some minimum time based on torque curve
        const minTime = (weightKg / (torqueNm * 2)) * 0.5;
        accelerationTime = Math.max(accelerationTime, minTime);
        
        return Math.round(accelerationTime * 10) / 10; // Round to 1 decimal place
    }

    /**
     * Calculate power-to-weight ratio
     * HP per kg
     */
    calculatePowerToWeight(powerHP, weight) {
        return Math.round((powerHP / weight) * 100) / 100;
    }

    /**
     * Calculate handling score (1-10)
     * Based on suspension, grip, and weight distribution
     */
    calculateHandling(suspension, tireGrip, weight, groundClearance) {
        // Suspension stiffness contributes to handling
        const suspensionFactor = (suspension / 10) * 3; // 0-3
        
        // Tire grip is crucial
        const gripFactor = (tireGrip / 1.2) * 4; // 0-4
        
        // Weight affects handling (lighter is better for handling)
        // Normalize to ~1200kg as reference
        const weightFactor = Math.min((1200 / weight) * 2, 2); // 0-2
        
        // Ground clearance affects cornering (lower is better)
        const heightFactor = (1 - (groundClearance - 10) / 15) * 1; // 0-1
        
        let score = suspensionFactor + gripFactor + weightFactor + heightFactor;
        
        // Cap at 10
        return Math.min(score, 10);
    }

    /**
     * Calculate efficiency score (1-10)
     * Based on power delivery and weight
     */
    calculateEfficiency(powerHP, weight, dragCoefficient) {
        // Power-to-weight is important for efficiency
        const pwr = this.calculatePowerToWeight(powerHP, weight);
        const pwrFactor = Math.min(pwr / 0.2 * 5, 5); // 0-5
        
        // Lower drag is more efficient
        const dragFactor = (1 - dragCoefficient / 0.5) * 5; // 0-5
        
        let score = Math.max(pwrFactor, 0) + Math.max(dragFactor, 0);
        
        // Cap at 10
        return Math.min(score, 10);
    }

    /**
     * Calculate overall rating (1-10)
     * Weighted average of all performance metrics
     */
    calculateOverallRating(topSpeed, acceleration, handling, efficiency) {
        // Normalize metrics
        const speedScore = Math.min(topSpeed / 300 * 10, 10); // Max speed ~300 km/h = 10
        const accelScore = Math.max(10 - acceleration / 1.5, 0); // Faster = higher score
        
        // Weighted average
        const overall = (
            speedScore * 0.25 +
            accelScore * 0.25 +
            handling * 0.25 +
            efficiency * 0.25
        );
        
        return Math.round(overall * 10) / 10;
    }
}

// Export for use in simulator
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CarPhysics;
}