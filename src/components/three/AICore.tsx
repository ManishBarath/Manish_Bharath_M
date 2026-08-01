"use client";

import { Component, useRef, useMemo, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

function ParticleSphere() {
    const pointsRef = useRef<THREE.Points>(null);
    const count = 2000;

    const originalPositions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const r = 1.8 + Math.random() * 0.3;
            pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            pos[i * 3 + 2] = r * Math.cos(phi);
        }
        return pos;
    }, []);

    const geometry = useMemo(() => {
        const geo = new THREE.BufferGeometry();

        const positions = originalPositions.slice();
        const colors = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const t = Math.random();
            colors[i * 3] = 0.3 + t * 0.3;
            colors[i * 3 + 1] = 0.3 + t * 0.1;
            colors[i * 3 + 2] = 0.9 + t * 0.1;
        }

        geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
        return geo;
    }, [originalPositions]);

    useFrame(({ clock }) => {
        if (!pointsRef.current) return;
        const t = clock.getElapsedTime();
        pointsRef.current.rotation.y = t * 0.1;
        pointsRef.current.rotation.x = Math.sin(t * 0.05) * 0.1;

        const posArr = pointsRef.current.geometry.attributes.position.array as Float32Array;
        for (let i = 0; i < count; i++) {
            const idx = i * 3;
            const ox = originalPositions[idx];
            const oy = originalPositions[idx + 1];
            const oz = originalPositions[idx + 2];
            const wave = Math.sin(t * 1.5 + ox * 2 + oy * 2) * 0.08;
            posArr[idx] = ox + ox * wave;
            posArr[idx + 1] = oy + oy * wave;
            posArr[idx + 2] = oz + oz * wave;
        }
        pointsRef.current.geometry.attributes.position.needsUpdate = true;
    });

    return (
        <points ref={pointsRef} geometry={geometry}>
            <pointsMaterial
                size={0.03}
                vertexColors
                transparent
                opacity={0.9}
                sizeAttenuation
                blending={THREE.AdditiveBlending}
                depthWrite={false}
            />
        </points>
    );
}

function OrbitalRing({ radius, speed, tilt }: { radius: number; speed: number; tilt: number }) {
    const ringRef = useRef<THREE.Mesh>(null);

    useFrame(({ clock }) => {
        if (ringRef.current) {
            ringRef.current.rotation.z = clock.getElapsedTime() * speed;
        }
    });

    return (
        <mesh ref={ringRef} rotation={[tilt, 0, 0]}>
            <torusGeometry args={[radius, 0.005, 16, 100]} />
            <meshBasicMaterial color="#6d5bfa" transparent opacity={0.3} />
        </mesh>
    );
}

function CoreGlow() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame(({ clock }) => {
        if (meshRef.current) {
            const s = 1 + Math.sin(clock.getElapsedTime() * 2) * 0.05;
            meshRef.current.scale.setScalar(s);
        }
    });

    return (
        <mesh ref={meshRef}>
            <sphereGeometry args={[0.5, 32, 32]} />
            <meshBasicMaterial color="#4f7df7" transparent opacity={0.15} />
        </mesh>
    );
}

export function AICore() {
    return (
        <CanvasErrorBoundary>
            <div className="w-full h-full min-h-[400px]">
                <Canvas
                    camera={{ position: [0, 0, 5], fov: 50 }}
                    style={{ background: "transparent" }}
                >
                <ambientLight intensity={0.2} />
                <pointLight position={[5, 5, 5]} intensity={0.5} color="#4f7df7" />
                <pointLight position={[-5, -5, 5]} intensity={0.3} color="#8b5cf6" />

                <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
                    <group>
                        <ParticleSphere />
                        <CoreGlow />
                        <OrbitalRing radius={2.4} speed={0.3} tilt={0.5} />
                        <OrbitalRing radius={2.8} speed={-0.2} tilt={-0.8} />
                        <OrbitalRing radius={3.1} speed={0.15} tilt={1.2} />
                    </group>
                </Float>

                <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    autoRotate
                    autoRotateSpeed={0.5}
                    maxPolarAngle={Math.PI / 1.5}
                    minPolarAngle={Math.PI / 3}
                />

                <EffectComposer>
                    <Bloom
                        intensity={1.5}
                        luminanceThreshold={0.1}
                        luminanceSmoothing={0.9}
                        mipmapBlur
                    />
                </EffectComposer>
            </Canvas>
            </div>
        </CanvasErrorBoundary>
    );
}

class CanvasErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
    state = { hasError: false };

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    render() {
        if (this.state.hasError) {
            return <div className="w-full h-full min-h-[400px]" />;
        }
        return this.props.children;
    }
}
