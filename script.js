const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const logo = {
    x: 100,
    y: 100,
    width: 120,
    height: 60,
    speedX: 2,
    speedY: 2,
    color: '#FF0080'
};

const colors = ['#FF0080', '#00FF80', '#0080FF', '#FFFF00', '#FF00FF', '#00FFFF'];
let colorIndex = 0;

function drawLogo() {
    ctx.fillStyle = logo.color;
    ctx.fillRect(logo.x, logo.y, logo.width, logo.height);
    
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('DVD', logo.x + logo.width / 2, logo.y + logo.height / 2);
}

function animate() {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    logo.x += logo.speedX;
    logo.y += logo.speedY;
    
    if (logo.x <= 0 || logo.x + logo.width >= canvas.width) {
        logo.speedX *= -1;
        logo.x = logo.x <= 0 ? 0 : canvas.width - logo.width;
        colorIndex = (colorIndex + 1) % colors.length;
        logo.color = colors[colorIndex];
    }
    
    if (logo.y <= 0 || logo.y + logo.height >= canvas.height) {
        logo.speedY *= -1;
        logo.y = logo.y <= 0 ? 0 : canvas.height - logo.height;
        colorIndex = (colorIndex + 1) % colors.length;
        logo.color = colors[colorIndex];
    }
    
    drawLogo();
    
    requestAnimationFrame(animate);
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

animate();