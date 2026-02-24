import React, { useState, useEffect } from 'react';

const HeroSection = () => {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    // Example conference date (can be updated to actual date)
    const conferenceDate = new Date('2026-12-15T09:00:00');

    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date().getTime();
            const distance = conferenceDate.getTime() - now;

            if (distance < 0) {
                clearInterval(timer);
                return;
            }

            setTimeLeft({
                days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((distance % (1000 * 60)) / 1000)
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative pt-20 h-screen flex items-center justify-center">
            {/* Background Image with Overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center"
                style={{
                    backgroundImage: 'url("/charminar.jpg")',
                    backgroundColor: '#1a1a1a', // Fallback
                }}
            >
                <div className="absolute inset-0 bg-black/60 md:bg-black/40"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20 md:mt-0">
                <h5 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight drop-shadow-lg">
                    3rd International Conference on Recent Trends in Microelectronics, Automation, Computing and Communications Systems (ICMACC 2026)
                </h5>
                <p className="text-xl md:text-2xl text-white mb-12 font-bold drop-shadow-md">
                    5th - 7th November 2026, Hyderabad
                </p>

                {/* Countdown Timer */}
                <div className="flex justify-center gap-4 md:gap-8">
                    {[
                        { label: 'Days', value: timeLeft.days },
                        { label: 'Hours', value: timeLeft.hours },
                        { label: 'Minutes', value: timeLeft.minutes },
                        { label: 'Seconds', value: timeLeft.seconds }
                    ].map((item) => (
                        <div key={item.label} className="bg-white/10 backdrop-blur-md rounded-lg p-4 min-w-[80px] md:min-w-[120px] border border-white/20">
                            <div className="text-3xl md:text-5xl font-bold text-white mb-1">{item.value.toString().padStart(2, '0')}</div>
                            <div className="text-sm md:text-base text-gray-300 uppercase tracking-wider">{item.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HeroSection;
