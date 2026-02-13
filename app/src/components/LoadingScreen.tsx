'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function LoadingScreen({ onFinished }: { onFinished: () => void }) {
    const [progress, setProgress] = useState(0);
    const [message, setMessage] = useState('Gathering love particles... ✨');

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((prev) => {
                const next = prev + Math.random() * 5;
                if (next >= 100) {
                    clearInterval(timer);
                    return 100;
                }
                return next;
            });
        }, 100);

        // Message cycle
        const messages = [
            'Gathering love particles... ✨',
            'Warming up the hearts... 💖',
            'Sprinkling some magic... 🧚‍♀️',
            'Almost ready for you... 🌸',
        ];

        let msgIndex = 0;
        const msgTimer = setInterval(() => {
            msgIndex = (msgIndex + 1) % messages.length;
            setMessage(messages[msgIndex]);
        }, 800);

        return () => {
            clearInterval(timer);
            clearInterval(msgTimer);
        };
    }, []);

    useEffect(() => {
        if (progress === 100) {
            setTimeout(onFinished, 500);
        }
    }, [progress, onFinished]);

    return (
        <motion.div
            className="fixed inset-0 z-[100] bg-[#FFD1DC] flex flex-col items-center justify-center"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
        >
            <div className="relative">
                {/* Bouncing Heart */}
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        y: [0, -20, 0]
                    }}
                    transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="text-8xl mb-8"
                >
                    💖
                </motion.div>

                {/* Loading Bar */}
                <div className="w-64 h-4 bg-white/50 rounded-full overflow-hidden backdrop-blur-sm">
                    <motion.div
                        className="h-full bg-gradient-to-r from-pink-400 to-purple-400"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                {/* Percentage */}
                <div className="mt-2 text-right text-sm font-medium text-pink-600 font-mono">
                    {Math.round(progress)}%
                </div>

                {/* Dynamic Message */}
                <motion.p
                    key={message}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-8 text-xl font-medium text-purple-700 text-center"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                    {message}
                </motion.p>
            </div>
        </motion.div>
    );
}
