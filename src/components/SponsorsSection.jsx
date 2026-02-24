import React from 'react';

const SponsorsSection = () => {
    const technicalSponsors = [
        { name: "IEEE Hyderabad Section", logo: "/hydsec.png" },
        { name: "IEEE Logo", logo: "/logo.png" } // Using generic logo for placeholder
    ];

    const inKindSponsors = [
        { name: "VNRVJIET", logo: "/anurag-logo-2 (1).png" }, // Reusing anurag logo
        { name: "Ananth Technologies", logo: "/ananth-tech.png" }
    ];

    const SponsorCard = ({ sponsor }) => (
        <div className="p-4 flex items-center justify-center hover:-translate-y-1 transition-all duration-300 h-32">
            <img
                src={sponsor.logo}
                alt={sponsor.name}
                className="max-h-full max-w-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
            />
        </div>
    );

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* In-Kind Sponsors */}
                <div className="mb-20">
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-12 relative pb-4">
                        In-Kind Sponsors
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-blue-600 rounded"></div>
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
                        {inKindSponsors.map((sponsor, index) => (
                            <SponsorCard key={index} sponsor={sponsor} />
                        ))}
                    </div>
                </div>

                {/* Technical Sponsors */}
                <div>
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-12 relative pb-4">
                        Technical Sponsors
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-blue-600 rounded"></div>
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
                        {technicalSponsors.map((sponsor, index) => (
                            <SponsorCard key={index} sponsor={sponsor} />
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default SponsorsSection;
