// ==========================================
// 1. CUSTOM CURSOR FOLLOWER
// ==========================================
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (cursor) {
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    }
});

function animateFollower() {
    if (follower) {
        followerX += (mouseX - followerX) * 0.15;
        followerY += (mouseY - followerY) * 0.15;
        follower.style.left = followerX + 'px';
        follower.style.top = followerY + 'px';
    }
    requestAnimationFrame(animateFollower);
}
animateFollower();

// Hover Effect
const interactables = document.querySelectorAll('a, .btn, .project-card, .skill-tag');
interactables.forEach(el => {
    el.addEventListener('mouseenter', () => {
        if (cursor && follower) {
            cursor.style.transform = 'translate(-50%, -50%) scale(0.5)';
            follower.style.transform = 'translate(-50%, -50%) scale(1.5)';
            follower.style.backgroundColor = 'rgba(5, 150, 105, 0.1)';
        }
    });
    el.addEventListener('mouseleave', () => {
        if (cursor && follower) {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            follower.style.transform = 'translate(-50%, -50%) scale(1)';
            follower.style.backgroundColor = 'transparent';
        }
    });
});

// ==========================================
// 2. MATRIX RAIN + NEURAL NODES BACKGROUND
// ==========================================
const canvas = document.getElementById('particles-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');

    // Resize
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

    // MATRIX RAIN SETUP
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+{}[]><~`";
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = [];
    for (let x = 0; x < columns; x++) drops[x] = 1;

    // NEURAL NODES SETUP
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 1;
            this.vy = (Math.random() - 0.5) * 1;
            this.radius = Math.random() * 2 + 1;
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(5, 150, 105, 0.4)';
            ctx.fill();
        }
    }
    const particles = [];
    for (let i = 0; i < 50; i++) particles.push(new Particle());

    function drawSciFiBackground() {
        // Light trail effect for Matrix (instead of dark)
        ctx.fillStyle = 'rgba(248, 250, 252, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // --- DRAW MATRIX RAIN ---
        ctx.fillStyle = 'rgba(5, 150, 105, 0.2)'; // Faint emerald green rain
        ctx.font = fontSize + 'px JetBrains Mono';
        for (let i = 0; i < drops.length; i++) {
            const text = chars.charAt(Math.floor(Math.random() * chars.length));
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        }

        // --- DRAW NEURAL NODES ---
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            // Connect Nodes
            for (let j = i; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 120) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(5, 150, 105, ${0.15 - distance / 1000})`;
                    ctx.lineWidth = 1;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }

            // Connect to Mouse/Follower
            const mDx = particles[i].x - followerX;
            const mDy = particles[i].y - followerY;
            const mDist = Math.sqrt(mDx * mDx + mDy * mDy);
            if (mDist < 150) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(5, 150, 105, ${0.4 - mDist / 400})`;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(followerX, followerY);
                ctx.stroke();
            }
        }
        requestAnimationFrame(drawSciFiBackground);
    }
    drawSciFiBackground();
}

// ==========================================
// 3. TYPEWRITER EFFECT
// ==========================================
const typeTarget = document.getElementById('typewriter');
if (typeTarget) {
    const phrases = ["Estudante ISCAC.", "Futuro Desenvolvedor de Software.", "Futuro Especialista em Cyber+IA."];
    let pIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentPhrase = phrases[pIndex];

        if (isDeleting) {
            typeTarget.innerText = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typeTarget.innerText = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentPhrase.length) {
            typeSpeed = 1500;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            pIndex = (pIndex + 1) % phrases.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }
    setTimeout(type, 1000);
}

// ==========================================
// 4. 3D TILT EFFECT FOR CARDS
// ==========================================
const cards = document.querySelectorAll('.project-card');
cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
});

// ==========================================
// 5. SCROLL ANIMATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.animate-section');
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => sectionObserver.observe(section));

    setTimeout(() => {
        const h = document.getElementById('hero');
        if (h) h.classList.add('visible');
    }, 100);
});
