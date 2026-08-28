// Game objects

class GameObject {
    constructor(x, y, width, height, type = 'cube') {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.type = type;
        this.velocityX = 0;
        this.velocityY = 0;
        this.rotation = 0;
        this.rotationVelocity = 0;
        this.color = Utils.randomColor();
        this.isStatic = false;
        this.onGround = false;
        this.mass = (width * height) / 10000;
        this.selected = false;
    }

    update(deltaTime, groundY, objects) {
        if (!this.isStatic) {
            Physics.applyGravity(this, deltaTime);
            Physics.applyFriction(this);
            Physics.updatePosition(this, deltaTime);
            Physics.checkGround(this, groundY);

            // Collision detection
            objects.forEach(obj => {
                if (obj !== this && Physics.checkCollision(this, obj)) {
                    Physics.bounceOff(this, obj);
                }
            });

            // Rotation
            this.rotation += this.rotationVelocity;
            this.rotationVelocity *= 0.98;
        }

        // Boundary check
        if (this.x < 0) {
            this.x = 0;
            this.velocityX *= -Physics.bounce;
        }
        if (this.x + this.width > window.innerWidth) {
            this.x = window.innerWidth - this.width;
            this.velocityX *= -Physics.bounce;
        }
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
        ctx.rotate(this.rotation);

        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 15;
        ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);

        if (this.selected) {
            ctx.strokeStyle = '#00ff88';
            ctx.lineWidth = 3;
            ctx.strokeRect(-this.width / 2, -this.height / 2, this.width, this.height);
        }

        ctx.restore();
    }

    contains(x, y) {
        return Utils.pointInRect(x, y, this.x, this.y, this.width, this.height);
    }
}

class Sphere extends GameObject {
    constructor(x, y, radius) {
        super(x, y, radius * 2, radius * 2, 'sphere');
        this.radius = radius;
    }

    draw(ctx) {
        ctx.save();
        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.arc(this.x + this.radius, this.y + this.radius, this.radius, 0, Math.PI * 2);
        ctx.fill();

        if (this.selected) {
            ctx.strokeStyle = '#00ff88';
            ctx.lineWidth = 3;
            ctx.stroke();
        }
        ctx.restore();
    }
}

console.log('✓ Objects loaded');