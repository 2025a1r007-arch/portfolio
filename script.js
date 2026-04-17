const canvas = document.getElementById('matrix-bg');
const ctx = canvas.getContext('2d');

function initCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

initCanvas();

// Circuit characters / bits - technical and matrix-like
const letters = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*<>[]{}';
const fontSize = 16;
let columns = Math.floor(canvas.width / fontSize);

let drops = [];
for (let x = 0; x < columns; x++) {
    drops[x] = Math.random() * -100; // randomize start offset so they don't all fall at once
}

function draw() {
    // Semi-transparent black background to create tail effect
    ctx.fillStyle = 'rgba(13, 13, 13, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00f0ff'; // Electric blue
    ctx.font = fontSize + 'px "Space Mono", monospace';

    for (let i = 0; i < drops.length; i++) {
        // Skip negative drops to delay start
        if (drops[i] < 0) {
            drops[i]++;
            continue;
        }

        const text = letters.charAt(Math.floor(Math.random() * letters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        // Reset drop to the top randomly
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.95) {
            drops[i] = 0;
        }
        drops[i] += 0.5; // Controls speed of fall
    }
}

// 60FPS animation loop
function animate() {
    draw();
    requestAnimationFrame(animate);
}

animate();

window.addEventListener('resize', () => {
    initCanvas();
    columns = Math.floor(canvas.width / fontSize);
    
    // Resize drops array
    const oldLength = drops.length;
    drops.length = columns;
    for (let x = oldLength; x < columns; x++) {
        drops[x] = Math.random() * -100;
    }
});
