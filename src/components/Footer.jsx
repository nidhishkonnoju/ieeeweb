import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Corporate Links Row */}
                <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mb-12 border-b border-gray-800 pb-8 text-sm font-medium">
                    <a href="#" className="hover:text-blue-400 transition-colors">IEEE Home</a>
                    <a href="#" className="hover:text-blue-400 transition-colors">Contact & Support</a>
                    <a href="#" className="hover:text-blue-400 transition-colors">Accessibility</a>
                    <a href="#" className="hover:text-blue-400 transition-colors">Nondiscrimination Policy</a>
                    <a href="#" className="hover:text-blue-400 transition-colors">Privacy & Opting Out of Cookies</a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

                    {/* Venue */}
                    <div>
                        <h3 className="text-xl font-bold text-white mb-6">Venue</h3>
                        <p className="mb-2 font-semibold">Anurag School of Engineering</p>
                        <p className="text-gray-400 leading-relaxed">
                            Ghatkesar Rd, Venkatapur,<br />
                            Hyderabad, Majarguda, Telangana 500088<br />
                            Telangana State, India.
                        </p>
                    </div>

                    {/* Contact Us */}
                    <div>
                        <h3 className="text-xl font-bold text-white mb-6">Contact Us</h3>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li>
                                <span className="block font-semibold text-gray-300">Dr. Y. Padma Sai</span>
                                Mobile: +91 9440611725
                            </li>
                            <li>
                                <span className="block font-semibold text-gray-300">Dr. L. V. Rajani Kumari</span>
                                Mobile: +91 9849603426
                            </li>
                            <li>
                                <span className="block font-semibold text-gray-300">Dr. D. Ramesh Reddy</span>
                                Mobile: +91 9705912853
                            </li>
                            <li className="mt-4">
                                <a href="https://www.anurag.edu.in/" className="text-blue-400 hover:text-blue-300 transition-colors">
                                    www.anurag.edu.in
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-bold text-white mb-6">Important Links</h3>
                        <ul className="space-y-3">
                            <li><a href="#" className="hover:text-blue-400 transition-colors">IEEE Author Center</a></li>
                            <li><a href="#" className="hover:text-blue-400 transition-colors">IEEE Plagiarism Policy</a></li>
                            <li><a href="#" className="hover:text-blue-400 transition-colors">IEEE Policy on AI Generated Text</a></li>
                        </ul>

                        <div className="mt-8 flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                                <span className="sr-only">LinkedIn</span>
                                in
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                                <span className="sr-only">Twitter</span>
                                𝕏
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
                    <p>© 2026 ICMACC. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
