'use client';

import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface ScratchRevealProps {
    revealContent: string;
    width?: number;
    height?: number;
}

export default function ScratchReveal({
    revealContent = "My Dearest Divya Sree,\n\nEvery moment with you is a treasure. Your smile lights up my world, and your love gives me strength. You are my forever, my always, my everything.\n\nWith all my heart,\nYours eternally 💕",
    width = 400,
    height = 500,
}: ScratchRevealProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isScratching, setIsScratching] = useState(false);
    const [revealPercentage, setRevealPercentage] = useState(0);
    const [isRevealed, setIsRevealed] = useState(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Create glittery heart cover
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, '#FF007F');
        gradient.addColorStop(0.5, '#FF69B4');
        gradient.addColorStop(1, '#E6E6FA');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        // Add glitter effect
        for (let i = 0; i < 200; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            const size = Math.random() * 3 + 1;
            const opacity = Math.random() * 0.8 + 0.2;

            ctx.beginPath();
            ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
        }

        // Add heart patterns
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        for (let i = 0; i < 15; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            drawHeart(ctx, x, y, 20 + Math.random() * 30);
        }

        // Add text hint
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.font = "bold 24px 'Quicksand', sans-serif";
        ctx.textAlign = 'center';
        ctx.fillText('✨ Scratch to reveal ✨', width / 2, height / 2 - 20);
        ctx.font = "18px 'Quicksand', sans-serif";
        ctx.fillText('your special message', width / 2, height / 2 + 20);

        // Draw decorative heart
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        drawHeart(ctx, width / 2, height / 2 + 80, 50);
    }, [width, height]);

    function drawHeart(
        ctx: CanvasRenderingContext2D,
        x: number,
        y: number,
        size: number
    ) {
        ctx.beginPath();
        ctx.moveTo(x, y + size / 4);
        ctx.bezierCurveTo(
            x,
            y,
            x - size / 2,
            y,
            x - size / 2,
            y + size / 4
        );
        ctx.bezierCurveTo(
            x - size / 2,
            y + size / 2,
            x,
            y + size * 0.75,
            x,
            y + size
        );
        ctx.bezierCurveTo(
            x,
            y + size * 0.75,
            x + size / 2,
            y + size / 2,
            x + size / 2,
            y + size / 4
        );
        ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + size / 4);
        ctx.fill();
    }

    function scratch(e: React.MouseEvent | React.TouchEvent) {
        const canvas = canvasRef.current;
        if (!canvas || isRevealed) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const rect = canvas.getBoundingClientRect();
        let clientX: number, clientY: number;

        if ('touches' in e) {
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        } else {
            clientX = e.clientX;
            clientY = e.clientY;
        }

        const x = clientX - rect.left;
        const y = clientY - rect.top;

        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(x, y, 30, 0, Math.PI * 2);
        ctx.fill();

        // Calculate reveal percentage
        const imageData = ctx.getImageData(0, 0, width, height);
        let transparentPixels = 0;
        for (let i = 3; i < imageData.data.length; i += 4) {
            if (imageData.data[i] === 0) transparentPixels++;
        }
        const percentage = (transparentPixels / (width * height)) * 100;
        setRevealPercentage(percentage);

        // Auto-reveal when 50% scratched
        if (percentage > 50 && !isRevealed) {
            setIsRevealed(true);
        }
    }

    return (
        <section className="relative py-20 px-4" data-no-lantern="true">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center mb-12"
            >
                <h2
                    className="text-5xl md:text-7xl font-bold text-gradient mb-4"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                >
                    A Secret Message
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                    Something special awaits... just for you 💌
                </p>
            </motion.div>

            <div className="flex justify-center">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="scratch-container marshmallow-card relative"
                    style={{ width, height }}
                >
                    {/* Hidden content behind scratch layer */}
                    <motion.div
                        className="absolute inset-0 p-8 flex flex-col justify-center"
                        animate={{
                            opacity: isRevealed ? 1 : 0.3,
                        }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="text-center mb-4">
                            <span className="text-6xl">💌</span>
                        </div>
                        <div
                            className="text-lg text-black dark:text-white whitespace-pre-line text-center leading-relaxed font-medium"
                            style={{ fontFamily: "'Quicksand', sans-serif" }}
                        >
                            {revealContent}
                        </div>
                        <div className="text-center mt-6">
                            <span className="text-4xl">💕</span>
                        </div>
                    </motion.div>

                    {/* Scratch canvas layer */}
                    <canvas
                        ref={canvasRef}
                        width={width}
                        height={height}
                        className="scratch-canvas rounded-3xl"
                        onMouseDown={() => setIsScratching(true)}
                        onMouseUp={() => setIsScratching(false)}
                        onMouseLeave={() => setIsScratching(false)}
                        onMouseMove={(e) => isScratching && scratch(e)}
                        onTouchStart={() => setIsScratching(true)}
                        onTouchEnd={() => setIsScratching(false)}
                        onTouchMove={(e) => isScratching && scratch(e)}
                        style={{
                            opacity: isRevealed ? 0 : 1,
                            transition: 'opacity 1s ease',
                            pointerEvents: isRevealed ? 'none' : 'auto',
                        }}
                    />

                    {/* Progress indicator */}
                    {!isRevealed && revealPercentage > 0 && (
                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                            <div className="bg-white/80 rounded-full px-4 py-1 text-sm text-pink-500">
                                {Math.round(revealPercentage)}% revealed ✨
                            </div>
                        </div>
                    )}
                </motion.div>
            </div>

            {/* Celebration effect when revealed */}
            {isRevealed && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="fixed inset-0 pointer-events-none z-50"
                >
                    {[...Array(20)].map((_, i) => (
                        <motion.div
                            key={i}
                            initial={{
                                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                                y: (typeof window !== 'undefined' ? window.innerHeight : 800) + 50,
                                rotate: 0,
                            }}
                            animate={{
                                y: -100,
                                rotate: Math.random() * 360,
                            }}
                            transition={{
                                duration: 3 + Math.random() * 2,
                                delay: Math.random() * 0.5,
                                ease: 'easeOut',
                            }}
                            className="absolute text-4xl"
                        >
                            {['💕', '💖', '✨', '🌸', '💝'][Math.floor(Math.random() * 5)]}
                        </motion.div>
                    ))}
                </motion.div>
            )}
        </section>
    );
}
