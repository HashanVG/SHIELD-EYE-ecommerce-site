import React from 'react';
import background from '../assets/background.png';
import ExpandableGallery from '../components/ui/gallery-animation';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import home1 from '../assets/home1.jpg';
import home2 from '../assets/home2.jpg';
import home3 from '../assets/home3.jpg';

const Home = () => {
    return (
        <div className="fixed inset-0 w-full h-full bg-white text-black font-sans overflow-hidden flex flex-col">

            {/* Background Image - Raw, no overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src={background}
                    alt="Optical Store"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Shared Navbar */}
            <Navbar />

            {/* Main Content */}
            <main className="relative z-10 flex-1 overflow-y-auto w-full flex flex-col">
                <div className="flex-grow flex items-center w-full max-w-[1600px] mx-auto px-8 md:px-16">
                    <div className="w-full grid grid-cols-1 md:grid-cols-12">
                        {/* Left Space - Gallery */}
                        <div className="hidden md:flex md:col-span-6 items-center justify-center p-6">
                            <ExpandableGallery
                                images={[home1, home2, home3]}
                                className="w-full max-w-2xl"
                            />
                        </div>

                        {/* Text Content (Right side) */}
                        <div className="md:col-span-6 flex flex-col justify-center items-start space-y-6 pl-4 md:pl-12">
                            <div className="leading-none select-none">
                                <h1 className="block text-6xl md:text-8xl lg:text-9xl font-black text-black tracking-wide mb-2">
                                    SHIELD EYE
                                </h1>
                                <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900">
                                    offers reliable
                                </h2>
                            </div>
                            {/* Description - Adjusted width and weight */}
                            <p className="text-lg md:text-2xl font-bold text-black max-w-2xl leading-normal pt-2">
                                eye care solutions with premium lenses and frames designed to shield your vision and elevate your style.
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

export default Home;
