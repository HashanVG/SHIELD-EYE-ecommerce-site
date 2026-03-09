import React from 'react';
import background from '../assets/background.png';
import aboutImage from '../assets/about.jpg';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const About = () => {
    return (
        <div className="fixed inset-0 w-full h-full bg-white text-black font-sans overflow-hidden flex flex-col">

            {/* Background Image - Shared */}
            <div className="absolute inset-0 z-0">
                <img
                    src={background}
                    alt="Background"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Shared Navbar */}
            <Navbar />

            {/* Main Content */}
            <main className="relative z-10 flex-1 overflow-y-auto w-full flex flex-col">
                <div className="flex-grow flex items-center justify-center w-full px-8 md:px-16 py-8">
                    <div className="w-full max-w-5xl bg-[#E0E0E0]/90 backdrop-blur-sm rounded-xl shadow-2xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                        {/* Left: About Image */}
                        <div className="flex justify-center md:justify-center">
                            <div className="relative w-full max-w-[300px] aspect-[3/4] rounded-lg overflow-hidden shadow-lg">
                                <img
                                    src={aboutImage}
                                    alt="About Shield Eye"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>

                        {/* Right: Text Content */}
                        <div className="flex flex-col space-y-4 text-left">
                            <h2 className="flex flex-col md:flex-row md:items-baseline gap-2 text-3xl md:text-4xl">
                                <span className="font-serif font-bold text-black">SHIELD EYE</span>
                                <span className="font-sans font-medium text-black text-xl md:text-2xl">is committed to</span>
                            </h2>
                            <p className="font-sans text-base md:text-lg text-gray-900 leading-relaxed font-medium">
                                providing quality eye care, accurate vision solutions, and stylish eyewear you can trust. We offer premium lenses, modern frames, and professional eye testing to help protect and enhance your vision. Your eye health and comfort are always our priority.
                            </p>
                        </div>
                    </div>
                </div>
                {/* Shared Footer */}
                <Footer />
            </main>
        </div>
    );
};

export default About;
