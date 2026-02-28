import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function NeuralCore() {
    const pointsRef = useRef(null);

    // Create a massive amount of particles for the neural core
    const particlesCount = 4000;

    const [positions, initialPositions] = useMemo(() => {
        const p = new Float32Array(particlesCount * 3);
        const initial = new Float32Array(particlesCount * 3);

        for (let i = 0; i < particlesCount; i++) {
            // Golden ratio spiral on a sphere for even distribution
            const phi = Math.acos(-1 + (2 * i) / particlesCount);
            const theta = Math.sqrt(particlesCount * Math.PI) * phi;

            const r = 2.5 + Math.random() * 0.5; // Radius with slight variance

            const x = r * Math.cos(theta) * Math.sin(phi);
            const y = r * Math.sin(theta) * Math.sin(phi);
            const z = r * Math.cos(phi);

            p[i * 3] = x;
            p[i * 3 + 1] = y;
            p[i * 3 + 2] = z;

            initial[i * 3] = x;
            initial[i * 3 + 1] = y;
            initial[i * 3 + 2] = z;
        }
        return [p, initial];
    }, [particlesCount]);

    const targetMouse = useRef(new THREE.Vector2(0, 0));
    const currentMouse = useRef(new THREE.Vector2(0, 0));

    useFrame((state, delta) => {
        const time = state.clock.getElapsedTime();

        // Smoothly interpolate mouse position to prevent jerky particle snapping
        targetMouse.current.set(state.pointer.x * 2, state.pointer.y * 2);
        currentMouse.current.lerp(targetMouse.current, 0.08); // 0.08 determines the "weight" or drag of the smoothing

        const mouseX = currentMouse.current.x;
        const mouseY = currentMouse.current.y;

        if (pointsRef.current) {
            // Base rotation
            pointsRef.current.rotation.y = time * 0.05;
            pointsRef.current.rotation.x = time * 0.02;

            const positionsArray = pointsRef.current.geometry.attributes.position.array;

            // Animate particles (breathing and smoothed mouse interaction)
            for (let i = 0; i < particlesCount; i++) {
                const i3 = i * 3;
                const ix = initialPositions[i3];
                const iy = initialPositions[i3 + 1];
                const iz = initialPositions[i3 + 2];

                // Organic breathing effect using sine waves
                const noise = Math.sin(time * 2 + ix) * Math.cos(time * 2 + iy) * 0.1;

                // Mouse repulsion logic using the smoothed mouse coordinate
                const dx = ix - mouseX * 3;
                const dy = iy - mouseY * 3;
                const distSq = dx * dx + dy * dy;

                let repelX = 0;
                let repelY = 0;

                // Using distance squared is faster than Math.sqrt 4000x a frame
                if (distSq < 4.0) {
                    const repelStrength = (4.0 - distSq) * 0.3; // Gentle curve
                    repelX = dx * repelStrength;
                    repelY = dy * repelStrength;
                }

                positionsArray[i3] = ix + (ix * noise) + repelX;
                positionsArray[i3 + 1] = iy + (iy * noise) + repelY;
                positionsArray[i3 + 2] = iz + (iz * noise);
            }

            pointsRef.current.geometry.attributes.position.needsUpdate = true;
        }
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={particlesCount}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.03}
                color="#DC143C"
                transparent
                opacity={0.6}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
            />
        </points>
    );
}
