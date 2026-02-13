'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TrailParticle {
    id: number;
    x: number;
    y: number;
    type: 'star' | 'heart';
}

export default function MouseTrail() {
    const [particles, setParticles] = useState<TrailParticle[]>([]);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const handleMouseMove = useCallback((e: MouseEvent) => {
        // Only add particle every few pixels of movement
        if (Math.random() > 0.3) return;

        const newParticle: TrailParticle = {
            id: Date.now() + Math.random(),
            x: e.clientX,
            y: e.clientY,
            type: Math.random() > 0.5 ? 'star' : 'heart',
        };

        setParticles(prev => [...prev.slice(-15), newParticle]);
    }, []);

    useEffect(() => {
        if (!isClient) return;

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [isClient, handleMouseMove]);

    // Clean up old particles
    useEffect(() => {
        const interval = setInterval(() => {
            setParticles(prev => prev.filter(p => Date.now() - p.id < 1000));
        }, 100);
        return () => clearInterval(interval);
    }, []);

    if (!isClient) return null;

    return (
        <div className="fixed inset-0 pointer-events-none z-[9999]">
            <AnimatePresence>
                {particles.map(particle => (
                    <motion.div
                        key={particle.id}
                        initial={{
                            x: particle.x - 10,
                            y: particle.y - 10,
                            scale: 1,
                            opacity: 1,
                        }}
                        animate={{
                            y: particle.y - 30,
                            scale: 0,
                            opacity: 0,
                        }}
                        exit={{ opacity: 0 }}
                        transition={{
                            duration: 0.8,
                            ease: 'easeOut',
                        }}
                        className="absolute text-lg"
                        style={{ left: 0, top: 0 }}
                    >
                        {particle.type === 'star' ? '✨' : '💕'}
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}
