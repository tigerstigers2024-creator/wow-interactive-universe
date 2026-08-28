// UI management

const UI = {
    init: () => {
        // Spawn menu
        document.getElementById('spawnBtn').addEventListener('click', () => {
            UI.toggleMenu('spawnMenu');
        });

        // Tools menu
        document.getElementById('toolsBtn').addEventListener('click', () => {
            UI.toggleMenu('toolsMenu');
        });

        // Spawn buttons
        document.querySelectorAll('.propBtn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const prop = e.target.dataset.prop;
                Engine.spawnObject(prop);
                UI.toggleMenu('spawnMenu');
            });
        });

        // Tool buttons
        document.querySelectorAll('.toolBtn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tool = e.target.dataset.tool;
                Tools.setTool(tool);
                UI.toggleMenu('toolsMenu');
            });
        });

        // Reset button
        document.getElementById('resetBtn').addEventListener('click', () => {
            Engine.reset();
        });

        // Settings button
        document.getElementById('settingsBtn').addEventListener('click', () => {
            const newGravity = prompt('Enter gravity (0-20):', Physics.gravity);
            if (newGravity !== null) {
                Physics.setGravity(parseFloat(newGravity));
            }
        });
    },

    toggleMenu: (menuId) => {
        const menu = document.getElementById(menuId);
        document.querySelectorAll('.menu').forEach(m => {
            if (m.id !== menuId) m.classList.add('hidden');
        });
        menu.classList.toggle('hidden');
    },

    updateStats: (objectCount, fps) => {
        document.getElementById('objectCount').textContent = objectCount;
        document.getElementById('fps').textContent = fps;
    }
};

console.log('✓ UI loaded');