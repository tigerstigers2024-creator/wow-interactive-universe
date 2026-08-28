// Tools system

const Tools = {
    currentTool: 'grab',
    selectedObject: null,
    grabOffset: { x: 0, y: 0 },

    setTool: (toolName) => {
        Tools.currentTool = toolName;
        const toolNames = {
            'grab': 'Grab',
            'push': 'Push',
            'remove': 'Remove',
            'paint': 'Paint',
            'explode': 'Explode'
        };
        document.getElementById('currentTool').textContent = toolNames[toolName] || toolName;
    },

    useTool: (x, y, objects, event) => {
        switch (Tools.currentTool) {
            case 'grab':
                Tools.grab(x, y, objects);
                break;
            case 'push':
                Tools.push(x, y, objects);
                break;
            case 'remove':
                Tools.remove(x, y, objects);
                break;
            case 'paint':
                Tools.paint(x, y, objects);
                break;
            case 'explode':
                Tools.explode(x, y, objects);
                break;
        }
    },

    grab: (x, y, objects) => {
        objects.forEach(obj => obj.selected = false);
        for (let obj of objects) {
            if (obj.contains(x, y)) {
                obj.selected = true;
                Tools.selectedObject = obj;
                Tools.grabOffset.x = x - obj.x;
                Tools.grabOffset.y = y - obj.y;
                break;
            }
        }
    },

    moveGrabbed: (x, y) => {
        if (Tools.selectedObject) {
            Tools.selectedObject.x = x - Tools.grabOffset.x;
            Tools.selectedObject.y = y - Tools.grabOffset.y;
        }
    },

    push: (x, y, objects) => {
        objects.forEach(obj => {
            const dx = obj.x + obj.width / 2 - x;
            const dy = obj.y + obj.height / 2 - y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const range = 200;

            if (distance < range) {
                const force = (range - distance) / range * 10;
                obj.velocityX = (dx / distance) * force;
                obj.velocityY = (dy / distance) * force;
            }
        });
    },

    remove: (x, y, objects) => {
        for (let i = objects.length - 1; i >= 0; i--) {
            if (objects[i].contains(x, y)) {
                objects.splice(i, 1);
                break;
            }
        }
    },

    paint: (x, y, objects) => {
        for (let obj of objects) {
            if (obj.contains(x, y)) {
                obj.color = Utils.randomColor();
                break;
            }
        }
    },

    explode: (x, y, objects) => {
        const explosionRadius = 300;
        objects.forEach(obj => {
            const dx = obj.x + obj.width / 2 - x;
            const dy = obj.y + obj.height / 2 - y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < explosionRadius) {
                const force = (explosionRadius - distance) / explosionRadius * 20;
                obj.velocityX = (dx / distance) * force;
                obj.velocityY = (dy / distance) * force - 10;
                obj.rotationVelocity = Utils.random(-0.2, 0.2);
            }
        });
    }
};

console.log('✓ Tools loaded');