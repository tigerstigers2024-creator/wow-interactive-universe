// Player/Camera control

const Player = {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    zoom: 1,
    minZoom: 0.5,
    maxZoom: 3,

    handleMouseWheel: (event) => {
        event.preventDefault();
        const zoomSpeed = 0.1;
        if (event.deltaY < 0) {
            Player.zoom = Math.min(Player.maxZoom, Player.zoom + zoomSpeed);
        } else {
            Player.zoom = Math.max(Player.minZoom, Player.zoom - zoomSpeed);
        }
    },

    handlePan: (dx, dy) => {
        Player.x -= dx * 0.5;
        Player.y -= dy * 0.5;
    },

    applyCamera: (ctx) => {
        ctx.translate(Player.x, Player.y);
        ctx.scale(Player.zoom, Player.zoom);
        ctx.translate(-Player.x, -Player.y);
    }
};

console.log('✓ Player loaded');