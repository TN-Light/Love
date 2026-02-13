'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface TimeUnit {
    value: number;
    label: string;
    icon: string;
}

interface CountdownTimerProps {
    startDate?: Date;
}

export default function CountdownTimer({
    startDate = new Date('2024-02-14'), // Default Valentine's Day 2024
}: CountdownTimerProps) {
    const [timeUnits, setTimeUnits] = useState<TimeUnit[]>([]);
    const [totalSeconds, setTotalSeconds] = useState(0);

    useEffect(() => {
        const calculateTime = () => {
            const now = new Date();
            const diff = now.getTime() - startDate.getTime();

            const seconds = Math.floor(diff / 1000);
            const minutes = Math.floor(seconds / 60);
            const hours = Math.floor(minutes / 60);
            const days = Math.floor(hours / 24);
            const months = Math.floor(days / 30.44);
            const years = Math.floor(days / 365.25);

            setTotalSeconds(seconds);
            setTimeUnits([
                { value: years, label: 'Years', icon: '💝' },
                { value: months % 12, label: 'Months', icon: '🌸' },
                { value: days % 30, label: 'Days', icon: '☀️' },
                { value: hours % 24, label: 'Hours', icon: '⏰' },
                { value: minutes % 60, label: 'Minutes', icon: '✨' },
                { value: seconds % 60, label: 'Seconds', icon: '💫' },
            ]);
        };

        calculateTime();
        const interval = setInterval(calculateTime, 1000);

        return () => clearInterval(interval);
    }, [startDate]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: 'spring' as const, stiffness: 100 },
        },
    };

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
                    Our Love Story
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Every second together is a blessing 💕
                </p>
            </motion.div>

            <div className="max-w-5xl mx-auto">
                <motion.div
                    className="marshmallow-card"
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <div className="text-center mb-8">
                        <div className="text-2xl text-gray-600 mb-2">
                            We&apos;ve been in love for
                        </div>
                        <motion.div
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="text-5xl md:text-6xl font-bold text-gradient"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                            {totalSeconds.toLocaleString()}
                        </motion.div>
                        <div className="text-xl text-gray-500 mt-2">precious seconds ✨</div>
                    </div>

                    <motion.div
                        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        {timeUnits.map((unit, index) => (
                            <motion.div
                                key={unit.label}
                                variants={itemVariants}
                                className="text-center p-4 rounded-2xl bg-gradient-to-br from-pink-50 to-purple-50 border border-pink-100"
                                whileHover={{ scale: 1.05 }}
                            >
                                <motion.div
                                    className="text-4xl mb-2"
                                    animate={{ rotate: [0, 10, -10, 0] }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        delay: index * 0.2,
                                    }}
                                >
                                    {unit.icon}
                                </motion.div>
                                <motion.div
                                    key={unit.value}
                                    initial={{ scale: 1.2, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="text-4xl font-bold text-gray-800"
                                    style={{ fontFamily: "'Playfair Display', serif" }}
                                >
                                    {unit.value}
                                </motion.div>
                                <div className="text-sm text-gray-500 mt-1">{unit.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Milestone messages */}
                    <div className="mt-8 text-center">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1 }}
                            className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-pink-100 to-purple-100 text-pink-600"
                        >
                            <span className="mr-2">💖</span>
                            {timeUnits.length > 0 && timeUnits[0].value >= 1
                                ? `${timeUnits[0].value} beautiful year${timeUnits[0].value > 1 ? 's' : ''
                                } of love!`
                                : 'The beginning of our forever!'}
                            <span className="ml-2">💖</span>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Hand-drawn style decorations */}
            <div className="absolute top-10 left-10 text-6xl opacity-20 float">
                💕
            </div>
            <div
                className="absolute bottom-10 right-10 text-5xl opacity-20 float"
                style={{ animationDelay: '1.5s' }}
            >
                🌸
            </div>
        </section>
    );
}
