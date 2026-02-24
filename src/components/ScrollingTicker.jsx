import React from 'react';

const ScrollingTicker = () => {
    const items = [
        "Robotics Innovation Hackathon 2026 (click to view details)",
        "        ",
        "Registrations Opening Soon - Stay Tuned!",
        "        "
    ];

    return (
        <div className="bg-[#fbbf24] text-black overflow-hidden py-3">
            <div className="flex animate-ticker whitespace-nowrap whitespace-pre">
                {/* Duplicate items to create seamless infinite scroll loop */}
                {[...items, ...items, ...items].map((item, index) => (
                    <span key={index} className="mx-6 text-xl font-bold tracking-wide">
                        {item}
                    </span>
                ))}
            </div>
        </div>
    );
};

export default ScrollingTicker;
