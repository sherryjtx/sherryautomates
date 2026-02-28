import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function NeuralWeave() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        // Resize handler
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initNodes();
        };

        // Node properties
        const NODES_COUNT = window.innerWidth < 768 ? 60 : 120;
        const MAX_DISTANCE = 150;
        const MOUSE_RADIUS = 200;
        let nodes = [];

        // Mouse interaction
        let mouse = { x: -1000, y: -1000 };
        const handleMouseMove = (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY + window.scrollY; // Adjust for scroll if hero is full height
        };

        class Node {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.8;
                this.vy = (Math.random() - 0.5) * 0.8;
                this.radius = Math.random() * 2 + 1;
                this.baseAlpha = Math.random() * 0.5 + 0.3;
                // For the "pulse" effect
                this.pulseTime = Math.random() * Math.PI * 2;
                this.pulseSpeed = Math.random() * 0.02 + 0.01;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                // Bounce off edges smoothly
                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

                this.pulseTime += this.pulseSpeed;
            }

            draw() {
                // Determine alpha based on pulse
                const pulseAlpha = this.baseAlpha + Math.sin(this.pulseTime) * 0.1;

                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(220, 20, 60, ${pulseAlpha})`; // Deep Primary Red
                ctx.fill();

                // Faint glow
                if (pulseAlpha > this.baseAlpha) {
                    ctx.shadowBlur = 10;
                    ctx.shadowColor = 'rgba(220, 20, 60, 0.5)';
                    ctx.fill();
                    ctx.shadowBlur = 0; // reset
                }
            }
        }

        const initNodes = () => {
            nodes = [];
            for (let i = 0; i < NODES_COUNT; i++) {
                nodes.push(new Node());
            }
        };

        const drawConnections = () => {
            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    const dx = nodes[i].x - nodes[j].x;
                    const dy = nodes[i].y - nodes[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < MAX_DISTANCE) {
                        // Calculate opacity based on distance
                        let opacity = (1 - dist / MAX_DISTANCE) * 0.5; // Brighter standard lines

                        // Check mouse proximity for highlight
                        const mx = (nodes[i].x + nodes[j].x) / 2 - mouse.x;
                        const my = (nodes[i].y + nodes[j].y) / 2 - mouse.y;
                        const mouseDist = Math.sqrt(mx * mx + my * my);

                        // If line is near mouse, make it brighter and slightly thicker
                        let lineWidth = 1.0;
                        if (mouseDist < MOUSE_RADIUS) {
                            const mouseFactor = 1 - (mouseDist / MOUSE_RADIUS);
                            opacity += mouseFactor * 0.5; // Brighten up significantly
                            lineWidth = 1.0 + (mouseFactor * 2);
                        }

                        // "Smoke-like" quadratic curve instead of straight line
                        const midX = (nodes[i].x + nodes[j].x) / 2;
                        const midY = (nodes[i].y + nodes[j].y) / 2;

                        // Add slight warp based on time to make it feel organic, not rigid
                        const timeWarpX = Math.sin(Date.now() * 0.001 + i) * 10;
                        const timeWarpY = Math.cos(Date.now() * 0.001 + j) * 10;

                        ctx.beginPath();
                        ctx.moveTo(nodes[i].x, nodes[i].y);
                        ctx.quadraticCurveTo(
                            midX + timeWarpX,
                            midY + timeWarpY,
                            nodes[j].x,
                            nodes[j].y
                        );
                        ctx.lineWidth = lineWidth;
                        ctx.strokeStyle = `rgba(220, 20, 60, ${opacity})`;
                        ctx.stroke();
                    }
                }
            }
        };

        const animate = () => {
            // Dark trail effect for smoke-like persistence
            // Use clearRect instead of fillRect to prevent black background overpowering the dark section
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            nodes.forEach(node => {
                node.update();
                node.draw();
            });

            drawConnections();

            animationFrameId = requestAnimationFrame(animate);
        };

        // Initialization
        window.addEventListener('resize', resizeCanvas);
        window.addEventListener('mousemove', handleMouseMove);
        resizeCanvas();
        animate();

        // Clean up
        return () => {
            window.removeEventListener('resize', resizeCanvas);
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute top-0 left-0 w-full h-full z-0 pointer-events-auto opacity-100 mix-blend-screen"
            style={{
                background: 'transparent',
                pointerEvents: 'none',
                display: 'block'
            }}
        />
    );
}
