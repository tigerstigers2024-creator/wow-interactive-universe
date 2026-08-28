// Utility functions

const Utils = {
    // Distance calculation
    distance: (x1, y1, x2, y2) => {
        const dx = x2 - x1;
        const dy = y2 - y1;
        return Math.sqrt(dx * dx + dy * dy);
    },

    // Random number
    random: (min, max) => {
        return Math.random() * (max - min) + min;
    },

    // Random color
    randomColor: () => {
        const colors = [
            '#FF6B6B', '#4ECDC4', '#45B7D1',
            '#FFA07A', '#98D8C8', '#F7DC6F',
            '#BB8FCE', '#85C1E2', '#F8B195'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    },

    // Clamp value
    clamp: (value, min, max) => {
        return Math.max(min, Math.min(max, value));
    },

    // Lerp
    lerp: (a, b, t) => {
        return a + (b - a) * t;
    },

    // Check if point in rectangle
    pointInRect: (px, py, rx, ry, rw, rh) => {
        return px >= rx && px <= rx + rw && py >= ry && py <= ry + rh;
    },

    // Check if rectangles overlap
    rectOverlap: (x1, y1, w1, h1, x2, y2, w2, h2) => {
        return x1 < x2 + w2 && x1 + w1 > x2 && y1 < y2 + h2 && y1 + h1 > y2;
    }
};

console.log('✓ Utils loaded');