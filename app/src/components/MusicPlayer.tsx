'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MusicPlayer() {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(0.3);
    const [showControls, setShowControls] = useState(false);
    const [error, setError] = useState(false);

    useEffect(() => {
        // Initialize audio
        audioRef.current = new Audio('/music/bgm.mp3');
        audioRef.current.loop = true;
        audioRef.current.volume = volume;

        audioRef.current.onerror = () => {
            console.log("Music file not detected: Please add bgm.mp3 to public/music/");
            setError(true);
            setIsPlaying(false);
        };

        // Attempt auto-play
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                setIsPlaying(true);
                setError(false);
            }).catch(() => {
                setIsPlaying(false);
            });
        }

        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, []);

    const togglePlay = () => {
        if (!audioRef.current) return;
        if (error) {
            alert("Please add 'bgm.mp3' to public/music/ folder! 🎵");
            return;
        }

        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newVolume = parseFloat(e.target.value);
        setVolume(newVolume);
        if (audioRef.current) {
            audioRef.current.volume = newVolume;
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-auto" data-no-lantern="true">
            {/* Extended Controls (Volume) */}
            <AnimatePresence>
                {showControls && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.8 }}
                        className="mb-4 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-pink-100 w-48"
                    >
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs text-gray-400">🔈</span>
                            <input
                                type="range"
                                min="0"
                                max="1"
                                step="0.05"
                                value={volume}
                                onChange={handleVolumeChange}
                                className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-pink-500"
                            />
                            <span className="text-xs text-gray-400">🔊</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Vinyl Player UI */}
            <div className="relative group">
                {/* Music Notes Particles */}
                <AnimatePresence>
                    {isPlaying && (
                        <>
                            {[...Array(3)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 0, x: 0, scale: 0.5 }}
                                    animate={{
                                        opacity: [0, 1, 0],
                                        y: -80 - Math.random() * 40,
                                        x: (Math.random() - 0.5) * 50,
                                        scale: 1
                                    }}
                                    transition={{
                                        duration: 2 + Math.random(),
                                        repeat: Infinity,
                                        delay: i * 0.8
                                    }}
                                    className="absolute top-0 right-8 text-xl pointer-events-none"
                                >
                                    {['🎵', '🎶', '🎼'][i % 3]}
                                </motion.div>
                            ))}
                        </>
                    )}
                </AnimatePresence>

                {/* Turntable Base - Resized from w-32 to w-24 */}
                <motion.div
                    className="relative w-24 h-24 bg-gray-900 rounded-full shadow-2xl border-4 border-gray-800 flex items-center justify-center cursor-pointer overflow-hidden"
                    onClick={() => setShowControls(!showControls)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    {/* Vinyl Grooves */}
                    <div className="absolute inset-2 rounded-full border border-gray-700/50" />
                    <div className="absolute inset-4 rounded-full border border-gray-700/50" />
                    <div className="absolute inset-6 rounded-full border border-gray-700/50" />

                    {/* Album Art (Spinning) - Resized */}
                    <motion.div
                        className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center z-10"
                        animate={{ rotate: isPlaying ? 360 : 0 }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    >
                        <div className="w-2 h-2 bg-white rounded-full" />
                    </motion.div>

                    {/* Play/Pause Icon Overlay */}
                    <div
                        className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20"
                        onClick={(e) => {
                            e.stopPropagation();
                            togglePlay();
                        }}
                    >
                        <div className="bg-white/90 rounded-full p-2 text-pink-500 shadow-sm transform scale-75">
                            {isPlaying ? (
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
                            ) : (
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5"><path d="M8 5v14l11-7z" /></svg>
                            )}
                        </div>
                    </div>
                </motion.div>

                {/* Tone Arm - Resized */}
                <motion.div
                    className="absolute -top-3 -right-1 w-16 h-16 pointer-events-none origin-top-right z-30"
                    animate={{ rotate: isPlaying ? 25 : 0 }}
                    initial={{ rotate: 0 }}
                    transition={{ type: "spring", stiffness: 50 }}
                >
                    {/* Pivot */}
                    <div className="absolute top-1 right-1 w-5 h-5 bg-gray-300 rounded-full shadow-md border-2 border-gray-400" />
                    {/* Arm */}
                    <div className="absolute top-3 right-3 w-1 h-12 bg-gray-400 origin-top rotate-12" />
                    {/* Head */}
                    <div className="absolute bottom-1 left-6 w-4 h-6 bg-gray-800 rounded-sm rotate-12" />
                </motion.div>
            </div>
        </div>
    );
}
