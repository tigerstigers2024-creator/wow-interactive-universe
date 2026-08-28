// Main game engine

const Engine = {
    canvas: document.getElementById('gameCanvas'),
    ctx: null,
    objects: [],
    groundY: 0,
    lastTime: Date.now(),
    fps: 60,
    frameCount: 0,
    isDragging: false,
    dragStart: { x: 0, y: 0 },
    lastMouse: { x: 0, y: 0 },

    init: () => {
        Engine.ctx = Engine.canvas.getContext('2d');
        Engine.groundY = Engine.canvas.height - 50;
        Engine.setupEventListeners();
        UI.init();
        Tools.setTool('grab');
        
        // Spawn initial objects
        for (let i = 0; i < 5; i++) {
            Engine.spawnObject('cube');
        }

        Engine.gameLoop();
    },

    setupEventListeners: () => {
        // Mouse events
        Engine.canvas.addEventListener('mousedown', (e) => {
            const rect = Engine.canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            if (e.button === 0) { // Left click
                Tools.useTool(x, y, Engine.objects, e);
                Engine.isDragging = true;
                Engine.dragStart = { x, y };
            }
            Engine.lastMouse = { x, y };
        });

        Engine.canvas.addEventListener('mousemove', (e) => {
            const rect = Engine.canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            if (Engine.isDragging && Tools.currentTool === 'grab') {
                Tools.moveGrabbed(x, y);
            }

            if (e.buttons === 4) { // Middle click drag
                const dx = x - Engine.lastMouse.x;
                const dy = y - Engine.lastMouse.y;
                Player.handlePan(dx, dy);
            }

            Engine.lastMouse = { x, y };
        });

        Engine.canvas.addEventListener('mouseup', () => {
            Engine.isDragging = false;
        });

        // Mouse wheel zoom
        Engine.canvas.addEventListener('wheel', Player.handleMouseWheel);

        // Right click rotate
        Engine.canvas.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            if (Tools.selectedObject) {
                Tools.selectedObject.rotationVelocity = 0.1;
            }
        });

        // Window resize
        window.addEventListener('resize', () => {
            Engine.canvas.width = window.innerWidth;
            Engine.canvas.height = window.innerHeight;
            Engine.groundY = Engine.canvas.height - 50;
        });
    },

    spawnObject: (type) => {
        const x = Math.random() * (Engine.canvas.width - 100) + 50;
        const y = Math.random() * (Engine.canvas.height / 2) + 50;
        let obj;

        switch (type) {
            case 'cube':
                obj = new GameObject(x, y, 40, 40, 'cube');
                break;
            case 'sphere':
                obj = new Sphere(x, y, 25);
                break;
            case 'box':
                obj = new GameObject(x, y, 60, 40, 'box');
                break;
            case 'cylinder':
                obj = new GameObject(x, y, 30, 50, 'cylinder');
                break;
            case 'pyramid':
                obj = new GameObject(x, y, 50, 50, 'pyramid');
                break;
            case 'platform':
                obj = new GameObject(x, y, 120, 20, 'platform');
                obj.isStatic = true;
                break;
            default:
                obj = new GameObject(x, y, 40, 40, 'cube');
        }

        Engine.objects.push(obj);
    },

    update: (deltaTime) => {
        Engine.objects.forEach(obj => {
            obj.update(deltaTime, Engine.groundY, Engine.objects);
        });
    },

    draw: () => {
        // Clear canvas
        Engine.ctx.fillStyle = 'rgba(10, 26, 58, 0.1)';
        Engine.ctx.fillRect(0, 0, Engine.canvas.width, Engine.canvas.height);

        // Apply camera
        Engine.ctx.save();
        Player.applyCamera(Engine.ctx);

        // Draw ground
        Engine.ctx.fillStyle = 'rgba(0, 255, 136, 0.2)';
        Engine.ctx.fillRect(0, Engine.groundY, Engine.canvas.width, 50);
        Engine.ctx.strokeStyle = '#00ff88';
        Engine.ctx.lineWidth = 2;
        Engine.ctx.strokeRect(0, Engine.groundY, Engine.canvas.width, 50);

        // Draw objects
        Engine.objects.forEach(obj => obj.draw(Engine.ctx));

        Engine.ctx.restore();
    },

    gameLoop: () => {
        const now = Date.now();
        const deltaTime = (now - Engine.lastTime) / 1000;
        Engine.lastTime = now;

        Engine.update(deltaTime);
        Engine.draw();

        // Update FPS
        Engine.frameCount++;
        if (Engine.frameCount >= 60) {
            UI.updateStats(Engine.objects.length, Math.round(1 / deltaTime));
            Engine.frameCount = 0;
        }

        requestAnimationFrame(Engine.gameLoop);
    },

    reset: () => {
        Engine.objects = [];
        for (let i = 0; i < 5; i++) {
            Engine.spawnObject('cube');
        }
        Player.zoom = 1;
        Player.x = Engine.canvas.width / 2;
        Player.y = Engine.canvas.height / 2;
    }
};

// Start engine
window.addEventListener('load', Engine.init);
console.log('✓ Engine loaded - GMOD Sandbox ready!');