// Physics engine

const Physics = {
    gravity: 9.8,
    friction: 0.95,
    bounce: 0.6,
    airResistance: 0.99,

    applyGravity: (obj, deltaTime) => {
        if (!obj.isStatic) {
            obj.velocityY += Physics.gravity * deltaTime;
            obj.velocityX *= Physics.airResistance;
            obj.velocityY *= Physics.airResistance;
        }
    },

    applyFriction: (obj) => {
        if (obj.onGround) {
            obj.velocityX *= Physics.friction;
        }
    },

    updatePosition: (obj, deltaTime) => {
        obj.x += obj.velocityX * deltaTime;
        obj.y += obj.velocityY * deltaTime;
    },

    checkGround: (obj, groundY) => {
        if (obj.y + obj.height >= groundY) {
            obj.y = groundY - obj.height;
            obj.velocityY = 0;
            obj.onGround = true;
            return true;
        }
        obj.onGround = false;
        return false;
    },

    checkCollision: (obj1, obj2) => {
        return Utils.rectOverlap(
            obj1.x, obj1.y, obj1.width, obj1.height,
            obj2.x, obj2.y, obj2.width, obj2.height
        );
    },

    bounceOff: (obj1, obj2) => {
        const dx = (obj1.x + obj1.width / 2) - (obj2.x + obj2.width / 2);
        const dy = (obj1.y + obj1.height / 2) - (obj2.y + obj2.height / 2);
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 0) {
            const nx = dx / distance;
            const ny = dy / distance;

            obj1.velocityX = nx * 5;
            obj1.velocityY = ny * 5;
        }
    },

    setGravity: (value) => {
        Physics.gravity = value;
        document.getElementById('gravityValue').textContent = value.toFixed(1);
    }
};

console.log('✓ Physics loaded');