'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const messages = [
    "Your smile is my favorite sun ☀️",
    "You make my heart go doki-doki 💓",
    "I love you to the moon and back 🌙",
    "You're the marshmallows to my cocoa ☕",
    "Thinking of you makes me smile 😊",
    "You are my happy place 🏡",
    "Sending you 1000 hugs 🤗",
    "You're sweeter than a cupcake 🧁",
    "My heart beats just for you 💖",
    "You're magical ✨",
    // Add more if desired
];

export default function LoveCapsules() {
    const [isShaking, setIsShaking] = useState(false);
    const [poppedCapsule, setPoppedCapsule] = useState<{ id: number; message: string } | null>(null);

    const shakeJar = useCallback(() => {
        if (isShaking || poppedCapsule) return;

        setIsShaking(true);
        setTimeout(() => {
            setIsShaking(false);
            const randomMessage = messages[Math.floor(Math.random() * messages.length)];
            setPoppedCapsule({
                id: Date.now(),
                message: randomMessage,
            });
        }, 800);
    }, [isShaking, poppedCapsule]);

    const closeCapsule = () => setPoppedCapsule(null);

    return (
        <section className="relative py-20 px-4 flex flex-col items-center justify-center min-h-[60vh]" data-no-lantern="true">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-10"
            >
                <h2 className="text-4xl md:text-6xl font-bold text-gradient mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Daily Dose of Love
                </h2>
                <p className="text-gray-600">Tap the jar for a sweet surprise! 💊</p>
            </motion.div>

            {/* Jar Container */}
            <div className="relative w-64 h-80 cursor-pointer" onClick={shakeJar}>
                {/* Visual Jar */}
                <motion.div
                    className="w-full h-full bg-white/40 backdrop-blur-sm border-4 border-pink-200 rounded-[3rem] relative overflow-hidden shadow-xl"
                    animate={isShaking ? {
                        rotate: [-5, 5, -5, 5, 0],
                        x: [-2, 2, -2, 2, 0],
                    } : {}}
                    transition={{ duration: 0.5 }}
                >
                    {/* Lid */}
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-40 h-8 bg-pink-300 rounded-t-xl" />

                    {/* Capsules inside */}
                    <div className="absolute inset-0 p-6 flex flex-wrap content-end justify-center gap-2">
                        {Array.from({ length: 15 }).map((_, i) => (
                            <motion.div
                                key={i}
                                className={`w-8 h-12 rounded-full border border-black/5 shadow-sm transform rotate-${Math.floor(Math.random() * 360)}`}
                                style={{
                                    background: i % 2 === 0
                                        ? 'linear-gradient(135deg, #FFD1DC 50%, #FFF 50%)'
                                        : 'linear-gradient(135deg, #E0B0FF 50%, #FFF 50%)',
                                    rotate: Math.random() * 360
                                }}
                                animate={isShaking ? {
                                    y: [0, -10, 0],
                                    rotate: Math.random() * 30
                                } : {}}
                            />
                        ))}
                    </div>

                    {/* Glossy reflection */}
                    <div className="absolute top-10 right-4 w-4 h-40 bg-white/30 rounded-full blur-[2px]" />
                </motion.div>
            </div>

            {/* Popped Message Overlay */}
            <AnimatePresence>
                {poppedCapsule && (
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-[2px]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeCapsule}
                    >
                        <motion.div
                            className="bg-white p-8 rounded-[2rem] shadow-2xl max-w-sm mx-4 text-center border-4 border-pink-200 relative"
                            initial={{ scale: 0, rotate: -10 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0, rotate: 10 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="text-6xl mb-4">💊✨</div>
                            <h3 className="text-2xl font-bold text-pink-500 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                                Vitamin L(ove)
                            </h3>
                            <p className="text-xl text-gray-700 font-medium mb-6">
                                "{poppedCapsule.message}"
                            </p>
                            <button
                                onClick={closeCapsule}
                                className="marshmallow-btn px-6 py-2 text-pink-600 font-bold hover:scale-105 transition-transform"
                            >
                                Thanks! 💕
                            </button>

                            {/* Decor */}
                            <div className="absolute -top-4 -right-4 text-4xl">🌸</div>
                            <div className="absolute -bottom-4 -left-4 text-4xl">🦋</div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
