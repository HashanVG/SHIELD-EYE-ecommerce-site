import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const ContactUs = () => {
    return (
        <div className="min-h-screen w-full bg-white text-black font-sans flex flex-col">
            <Navbar />

            <main className="flex-grow w-full flex flex-col items-center justify-center p-6 md:p-12">
                <div className="max-w-4xl w-full bg-blue-50/50 backdrop-blur-sm rounded-3xl p-8 md:p-16 shadow-lg border border-blue-50 space-y-12">

                    {/* Header Section */}
                    <div className="text-center space-y-6">
                        <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-wide uppercase">
                            Contact Us
                        </h1>
                        <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
                            We’re here to help you with all your eye care needs. Whether you have questions about our products, need assistance with an order, or want to book a consultation, feel free to reach out to us anytime.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Get in Touch */}
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-[#1ca0c4] uppercase tracking-wide">
                                Get in Touch
                            </h2>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <span className="text-2xl">📧</span>
                                    <div>
                                        <span className="block font-bold text-gray-900">Email</span>
                                        <span className="text-gray-600">shieldeyeinfo@gmail.com</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-2xl">📞</span>
                                    <div>
                                        <span className="block font-bold text-gray-900">Telephone</span>
                                        <span className="text-gray-600">+94 71 049 7858</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Follow Us */}
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-[#1ca0c4] uppercase tracking-wide">
                                Follow Us
                            </h2>
                            <p className="text-gray-600 mb-4">
                                Stay connected with SHIELD EYE for the latest updates, offers, and eye care tips:
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" alt="Facebook" className="w-6 h-6" />
                                    <span className="font-bold text-gray-900">Facebook: Shield Eye</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" alt="Instagram" className="w-6 h-6" />
                                    <span className="font-bold text-gray-900">Instagram: Shield Eye</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer Note */}
                    <div className="pt-8 border-t border-blue-100 text-center">
                        <p className="text-gray-500 font-medium italic">
                            Our team is always ready to assist you and ensure you receive the best service and eye care experience.
                        </p>
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    );
};

export default ContactUs;
