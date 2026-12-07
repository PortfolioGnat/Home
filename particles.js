const canvas = document.getElementById("particle-canvas");

if (canvas) {
    const ctx = canvas.getContext("2d");

    let particles = [];
    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrame;

    const particleCount = 85;
    const connectionDistance = 140;

    const colors = [
        "86, 180, 233",
        "204, 121, 167",
        "158, 119, 220"
    ];

    function resizeCanvas() {
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width * pixelRatio;
        canvas.height = height * pixelRatio;

        canvas.style.width = width + "px";
        canvas.style.height = height + "px";

        ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    }

    function createParticles() {
        particles = [];

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1,
                color: colors[Math.floor(Math.random() * colors.length)]
            });
        }
    }

    function drawParticles() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach((particle, i) => {
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Keep particles inside the screen
            if (particle.x < 0 || particle.x > width) {
                particle.vx *= -1;
            }

            if (particle.y < 0 || particle.y > height) {
                particle.vy *= -1;
            }

            // Draw particles
            ctx.beginPath();
            ctx.arc(
                particle.x,
                particle.y,
                particle.radius,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = `rgba(${particle.color}, 0.85)`;
            ctx.fill();

            // Connect nearby particles
            for (let j = i + 1; j < particles.length; j++) {
                const other = particles[j];

                const dx = particle.x - other.x;
                const dy = particle.y - other.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < connectionDistance) {
                    const opacity = 1 - distance / connectionDistance;

                    ctx.beginPath();
                    ctx.moveTo(particle.x, particle.y);
                    ctx.lineTo(other.x, other.y);

                    ctx.strokeStyle =
                        `rgba(86, 180, 233, ${opacity * 0.22})`;

                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        });
    }

    function animate() {
        drawParticles();
        animationFrame = requestAnimationFrame(animate);
    }

    function initializeParticles() {
        cancelAnimationFrame(animationFrame);

        resizeCanvas();
        createParticles();

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            drawParticles();
            return;
        }

        animate();
    }

    window.addEventListener("resize", initializeParticles);

    initializeParticles();
}
