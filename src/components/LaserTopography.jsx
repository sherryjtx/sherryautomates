import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function TerrainMesh() {
    const meshRef = useRef();
    const materialRef = useRef();

    // Generate a bumpy plane geometry to simulate terrain topography
    const geometry = useMemo(() => {
        const geo = new THREE.PlaneGeometry(30, 30, 60, 60);
        const count = geo.attributes.position.count;
        for (let i = 0; i < count; i++) {
            const x = geo.attributes.position.getX(i);
            const y = geo.attributes.position.getY(i);

            // Generate some pseudo-random bumps using sine waves
            const z = Math.sin(x * 0.5) * Math.cos(y * 0.5) * 1.5 +
                Math.sin(x * 1.5) * Math.cos(y * 1.5) * 0.4;

            geo.attributes.position.setZ(i, z);
        }
        geo.computeVertexNormals();
        return geo;
    }, []);

    useFrame((state) => {
        if (!meshRef.current) return;

        // Very slow, ominous rotation
        meshRef.current.rotation.z = state.clock.elapsedTime * 0.02;

        // Bob up and down very slightly
        meshRef.current.position.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.2 - 2;
    });

    return (
        <mesh ref={meshRef} geometry={geometry} rotation={[-Math.PI / 2.5, 0, 0]} position={[0, -2, -5]}>
            <meshStandardMaterial
                ref={materialRef}
                color="#050505"      // Base color is almost black
                wireframe={true}     // Topology lines
                emissive="#DC143C"   // Deep red lines
                emissiveIntensity={0.1} // Barely visible normally
                transparent={true}
                opacity={0.6}
            />
        </mesh>
    );
}

// Mouse-tracking spotlight that acts as the "flashlight"
function ScannerLight() {
    const lightRef = useRef();

    // We use a custom object to track the mouse in 3D space
    const target = useMemo(() => new THREE.Object3D(), []);

    useFrame((state) => {
        if (!lightRef.current) return;

        // Convert mouse coordinates (-1 to +1) to 3D world space
        const x = (state.pointer.x * state.viewport.width) / 2;
        const y = (state.pointer.y * state.viewport.height) / 2;

        // Smoothly interpolate the light position towards the mouse
        target.position.set(x, y, -5);
        lightRef.current.target = target;

        // Slight color shifting to simulate a "radar/laser" scan
        const intensityPulse = Math.sin(state.clock.elapsedTime * 3) * 20 + 50;
        lightRef.current.intensity = intensityPulse;
    });

    return (
        <>
            <primitive object={target} />
            <spotLight
                ref={lightRef}
                position={[0, 10, 5]}
                angle={0.4}
                penumbra={0.8}
                color="#DC143C"
                distance={30}
                intensity={50}
            />
        </>
    );
}

// The massive sweeping red laser line
function RadarSweep() {
    const sweepRef = useRef();

    useFrame((state) => {
        if (!sweepRef.current) return;

        // Sweep back and forth across the terrain
        sweepRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.5) * 15;
    });

    return (
        <pointLight
            ref={sweepRef}
            position={[0, 0, -2]}
            color="#FF0033" // Brighter red for the laser
            intensity={150}
            distance={10}
            decay={2}
        />
    );
}

export default function LaserTopography() {
    return (
        <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-auto bg-background mix-blend-screen opacity-80 transition-opacity duration-1000">
            <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
                {/* Very faint ambient light so it's not totally black */}
                <ambientLight intensity={0.05} color="#DC143C" />

                <ScannerLight />
                <RadarSweep />
                <TerrainMesh />

                {/* Thick fog to hide the edges of the terrain */}
                <fog attach="fog" args={['#0A0A0A', 3, 15]} />
            </Canvas>
        </div>
    );
}
