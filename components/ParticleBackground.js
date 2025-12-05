"use client";
import { useEffect, useRef } from "react";

export default function ParticleBackground() {
    const canvasRef = useRef(null);

    const particles = [];
    const PARTICLE_COUNT = 850;
    const PARTICLE_COLOR = "rgb(191, 247, 71)";
    const PARTICLE_SIZE = 2.1;

    let mouseX = null;
    let mouseY = null;
    let lastMouseMove = Date.now();
    let hoveredParticles = new Set();

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        const setCanvasSize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            generateParticles();
        };

        const generateParticles = () => {
            particles.length = 0;

            for (let i = 0; i < PARTICLE_COUNT; i++) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    glow: 0,
                    id: i
                });
            }
        };

        const render = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const now = Date.now();
            const mouseIdle = now - lastMouseMove > 1100; // idle after 1.1s

            particles.forEach((p) => {
                // 🌙 Subtle random cluster glow when idle
                if (mouseIdle) {
                    if (Math.random() < 0.006) {
                        const clusterSize = 3 + Math.floor(Math.random() * 4); // 3–6 particles glow together
                        for (let i = 0; i < clusterSize; i++) {
                            const randomIndex = Math.floor(Math.random() * particles.length);
                            const target = particles[randomIndex];
                            target.glow = 0.18 + Math.random() * 0.12; // subtle glow
                        }
                    }
                }

                // 🌟 Keep hovered particles glowing strong until mouse moves again
                if (hoveredParticles.has(p.id)) {
                    p.glow = 0.85;
                }

                // Draw glowing particle
                if (p.glow > 0.01) {
                    ctx.beginPath();
                    ctx.arc(
                        p.x,
                        p.y,
                        PARTICLE_SIZE * (0.7 + p.glow), // smaller glow radius
                        0,
                        Math.PI * 2
                    );

                    ctx.fillStyle = PARTICLE_COLOR.replace("rgb", "rgba").replace(
                        ")",
                        `,${p.glow})`
                    );
                    ctx.fill();

                    // If not hovered → fade slowly
                    if (!hoveredParticles.has(p.id)) {
                        p.glow *= 0.93;
                    }
                }
            });

            requestAnimationFrame(render);
        };

        const handleMouseMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            mouseX = e.clientX - rect.left;
            mouseY = e.clientY - rect.top;

            lastMouseMove = Date.now();
            hoveredParticles.clear(); // remove old locked glows

            particles.forEach((p) => {
                const dist = Math.hypot(mouseX - p.x, mouseY - p.y);

                // 🎯 Reduce hover radius (smaller glow zone)
                if (dist < 55) {
                    p.glow = 1.0;
                    hoveredParticles.add(p.id);
                }
            });
        };

        // Init
        setCanvasSize();
        render();

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("resize", setCanvasSize);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("resize", setCanvasSize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-auto"
        ></canvas>
    );
}

