'use client';

import { motion } from 'framer-motion';

// SVG Sticker for Dudu (White Bear) & Bubu (Panda)
// Using simple shapes and paths

export const DuduBubuHug = ({ className = "" }: { className?: string }) => (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
        <motion.g
            initial={{ scale: 0.8 }}
            animate={{ scale: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
            {/* Dudu (Bear) */}
            <circle cx="80" cy="100" r="40" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="2" />
            <circle cx="65" cy="90" r="4" fill="#333" />
            <circle cx="95" cy="90" r="4" fill="#333" />
            <path d="M75 100 Q80 110 85 100" stroke="#333" fill="none" strokeWidth="2" />
            <circle cx="60" cy="65" r="10" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="2" />
            <circle cx="100" cy="65" r="10" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="2" />

            {/* Bubu (Panda) */}
            <circle cx="120" cy="100" r="40" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="2" />
            <circle cx="105" cy="65" r="12" fill="#333" />
            <circle cx="145" cy="65" r="12" fill="#333" />
            <ellipse cx="110" cy="90" rx="8" ry="6" fill="#333" transform="rotate(-15 110 90)" />
            <ellipse cx="130" cy="90" rx="8" ry="6" fill="#333" transform="rotate(15 130 90)" />
            <path d="M115 100 Q120 110 125 100" stroke="#333" fill="none" strokeWidth="2" />

            {/* Arms Hugging */}
            <path d="M80 120 Q100 140 120 120" stroke="#FFFFFF" fill="none" strokeWidth="15" strokeLinecap="round" />

            {/* Hearts */}
            <path d="M100 50 L110 40 A5 5 0 0 0 100 30 A5 5 0 0 0 90 40 Z" fill="#FF69B4" transform="scale(0.8)" />
        </motion.g>
    </svg>
);

export const DuduBubuLove = ({ className = "" }: { className?: string }) => (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
        <motion.g
            initial={{ rotate: -5 }}
            animate={{ rotate: 5 }}
            transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        >
            {/* Dudu Holding Flower */}
            <circle cx="100" cy="100" r="50" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="2" />
            <circle cx="80" cy="60" r="15" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="2" />
            <circle cx="120" cy="60" r="15" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="2" />

            {/* Face */}
            <circle cx="85" cy="90" r="5" fill="#333" />
            <circle cx="115" cy="90" r="5" fill="#333" />
            <circle cx="85" cy="105" r="8" fill="#FFB6C1" opacity="0.6" />
            <circle cx="115" cy="105" r="8" fill="#FFB6C1" opacity="0.6" />
            <path d="M95 100 Q100 110 105 100" stroke="#333" fill="none" strokeWidth="3" />

            {/* Flower */}
            <circle cx="140" cy="120" r="10" fill="#FF69B4" />
            <path d="M140 120 L140 160" stroke="#4CAF50" strokeWidth="4" />
            <ellipse cx="150" cy="140" rx="8" ry="4" fill="#81C784" transform="rotate(-30 150 140)" />
        </motion.g>
    </svg>
);

export const DuduBubuKiss = ({ className = "" }: { className?: string }) => (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
        {/* Dudu Leaning In */}
        <motion.g animate={{ x: [0, 5, 0] }} transition={{ duration: 1, repeat: Infinity }}>
            <circle cx="70" cy="100" r="45" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="2" />
            <circle cx="50" cy="60" r="12" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="2" />
            <circle cx="90" cy="60" r="12" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="2" />
            <circle cx="60" cy="90" r="4" fill="#333">
                <animate attributeName="cy" values="90;92;90" dur="2s" repeatCount="indefinite" />
            </circle>
            <circle cx="80" cy="92" r="6" fill="#FFB6C1" opacity="0.6" />
        </motion.g>

        {/* Bubu Leaning In */}
        <motion.g animate={{ x: [0, -5, 0] }} transition={{ duration: 1, repeat: Infinity }}>
            <circle cx="130" cy="100" r="45" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="2" />
            <circle cx="110" cy="60" r="14" fill="#333" />
            <circle cx="150" cy="60" r="14" fill="#333" />
            <ellipse cx="120" cy="90" rx="8" ry="6" fill="#333" transform="rotate(-10 120 90)" />
            <circle cx="140" cy="92" r="6" fill="#FFB6C1" opacity="0.6" />
        </motion.g>

        {/* Heart appearing */}
        <motion.path
            d="M100 80 L110 70 A5 5 0 0 0 100 60 A5 5 0 0 0 90 70 Z"
            fill="#FF1493"
            initial={{ opacity: 0, scale: 0, y: 10 }}
            animate={{ opacity: 1, scale: 1.5, y: -20 }}
            transition={{ duration: 1.5, repeat: Infinity }}
        />
    </svg>
);
