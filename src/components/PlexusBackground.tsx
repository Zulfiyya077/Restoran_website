"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";

function createRng(seed: number) {
    let state = seed >>> 0;
    return () => {
        state = (Math.imul(1664525, state) + 1013904223) >>> 0;
        return state / 4294967296;
    };
}

function createPlexusState(count: number) {
    const random = createRng(0x51ed ^ count);
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
        positions[i * 3] = (random() - 0.5) * 10;
        positions[i * 3 + 1] = (random() - 0.5) * 10;
        positions[i * 3 + 2] = (random() - 0.5) * 10;
        velocities[i * 3] = (random() - 0.5) * 0.01;
        velocities[i * 3 + 1] = (random() - 0.5) * 0.01;
        velocities[i * 3 + 2] = (random() - 0.5) * 0.01;
    }

    return { positions, velocities };
}

function PlexusParticles({ count = 100 }: { count?: number }) {
    const pointsRef = useRef<THREE.Points>(null);
    const linesRef = useRef<THREE.LineSegments>(null);
    const simRef = useRef<{ positions: Float32Array; velocities: Float32Array } | null>(null);
    const initial = useMemo(() => createPlexusState(count), [count]);

    useFrame(() => {
        if (!pointsRef.current || !linesRef.current) return;

        if (!simRef.current) {
            simRef.current = {
                positions: initial.positions.slice(),
                velocities: initial.velocities.slice(),
            };
            pointsRef.current.geometry.setAttribute(
                "position",
                new THREE.BufferAttribute(simRef.current.positions, 3),
            );
        }

        const positions = simRef.current.positions;
        const velocities = simRef.current.velocities;
        const linePositions: number[] = [];
        const maxDistanceSq = 2.25; // 1.5 * 1.5

        for (let i = 0; i < count; i++) {
            positions[i * 3] += velocities[i * 3];
            positions[i * 3 + 1] += velocities[i * 3 + 1];
            positions[i * 3 + 2] += velocities[i * 3 + 2];

            if (Math.abs(positions[i * 3]) > 5) velocities[i * 3] *= -1;
            if (Math.abs(positions[i * 3 + 1]) > 5) velocities[i * 3 + 1] *= -1;
            if (Math.abs(positions[i * 3 + 2]) > 5) velocities[i * 3 + 2] *= -1;

            for (let j = i + 1; j < count; j++) {
                const dx = positions[i * 3] - positions[j * 3];
                const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
                const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
                const distSq = dx * dx + dy * dy + dz * dz;

                if (distSq < maxDistanceSq) {
                    linePositions.push(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]);
                    linePositions.push(positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]);
                }
            }
        }

        pointsRef.current.geometry.attributes.position.needsUpdate = true;
        linesRef.current.geometry.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    });

    return (
        <>
            <points ref={pointsRef}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={count}
                        array={initial.positions}
                        itemSize={3}
                        args={[initial.positions, 3]}
                    />
                </bufferGeometry>
                <pointsMaterial color="#CBB26A" size={0.05} transparent opacity={0.6} />
            </points>
            <lineSegments ref={linesRef}>
                <bufferGeometry />
                <lineBasicMaterial color="#CBB26A" transparent opacity={0.15} />
            </lineSegments>
        </>
    );
}

export default function PlexusBackground() {
    const reduceMotion = useReducedMotion();
    const [phone, setPhone] = useState(false);

    useEffect(() => {
        const media = window.matchMedia("(max-width: 767px)");
        const update = () => setPhone(media.matches);
        update();
        media.addEventListener("change", update);
        return () => media.removeEventListener("change", update);
    }, []);

    if (phone) return null;

    return (
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
            <Canvas camera={{ position: [0, 0, 5], fov: 75 }} frameloop={reduceMotion ? "demand" : "always"}>
                <PlexusParticles count={45} />
            </Canvas>
        </div>
    );
}
