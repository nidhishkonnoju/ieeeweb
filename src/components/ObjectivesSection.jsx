import React from 'react';

const ObjectivesSection = () => {
    const objectives = [
        "To address practical challenges encountered and discuss innovative solutions adopted in allied fields of electronics, computing, and automation.",
        "To bring Academicians, Researchers and Industry Experts across the globe to submit and present basic and applied work in the wide domains of Microelectronics, Automation, Computing and Communications Systems and allied areas of study.",
        "To create a platform to exchange knowledge, research results, innovations, and developments in the allied fields of electronics, computing, and automation.",
        "To provide an opportunity for students, researchers, and engineers to interact with the experts on technical matters, research methodologies, career advice, vision into the future, and preparedness for better societal impact through technological interventions.",
        "To deliver and discuss the latest developments in VLSI, IoT, Communication, Automation, Signal Processing and Biomedical Engineering applications by eminent personalities from premier institutes and organizations."
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl font-bold text-center text-teal-600 mb-16">Objectives</h2>

                <div className="space-y-6">
                    {objectives.map((objective, index) => (
                        <div
                            key={index}
                            className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 flex items-start"
                        >
                            <div className="flex-shrink-0 mt-1.5">
                                <div className="h-2 w-2 bg-teal-500 rounded-full"></div>
                            </div>
                            <p className="ml-4 text-gray-700 leading-relaxed text-lg">
                                {objective}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ObjectivesSection;
