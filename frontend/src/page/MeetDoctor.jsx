import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import doctor1 from '../assets/doctor/260c06e4612a1bcca2ebc97cbe1ef392.jpg';
import doctor2 from '../assets/doctor/72d1ab9f40a7141355c81ffb79cb462a.jpg';
import doctor3 from '../assets/doctor/7831125d1ea5c2353a45ef316726ec6a.jpg';

const MeetDoctor = () => {
    return (
        <div className="fixed inset-0 w-full h-full bg-gray-50 text-black font-sans overflow-hidden flex flex-col">
            <Navbar />

            <main className="flex-1 overflow-y-auto w-full flex flex-col">
                <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-4 lg:py-6 w-full flex-grow">
                    <h1 className="text-3xl md:text-4xl font-black text-center mb-6 uppercase tracking-wide text-gray-900">
                        Meet Our Specialists
                    </h1>

                    <div className="flex flex-col xl:flex-row gap-12 lg:gap-16 items-start">
                        {/* Text Content - Left Side */}
                        <div className="xl:w-1/2 space-y-8 pt-4">
                            <div className="space-y-6">
                                <h2 className="text-3xl md:text-4xl font-bold text-[#1ca0c4] leading-tight">
                                    Your Vision Deserves <br />
                                    <span className="text-gray-900">Truly Expert Care</span>
                                </h2>
                                <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl">
                                    At <span className="font-bold text-gray-800">SHIELD EYE</span>, we connect you with experienced and qualified eye specialists who are ready to help with checkups, vision concerns, and personalized advice.
                                </p>
                                <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
                                    Whether you need to update your prescription, discuss contact lenses, or address general eye health questions, our dedicated team is here to support your visual wellness journey.
                                </p>
                            </div>

                            {/* Booking Card */}
                            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>

                                <h3 className="text-2xl font-black text-gray-900 mb-4 relative z-10">Book Your Appointment</h3>
                                <p className="text-gray-600 mb-6 relative z-10">
                                    It's simple. Call our hotline to schedule your consultation at a time that works for you.
                                </p>

                                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 relative z-10">
                                    <div className="bg-[#1ca0c4] text-white px-6 py-3 rounded-xl flex items-center gap-3 shadow-lg transform group-hover:translate-x-1 transition-transform">
                                        <span className="text-2xl">📞</span>
                                        <span className="text-lg font-bold">071 111 1111</span>
                                    </div>
                                    <span className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                                        Available 9AM - 6PM
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Images - Right Side Mosaic */}
                        <div className="xl:w-1/2 w-full h-[60vh] md:h-[50vh] xl:h-[600px] max-h-[600px] grid grid-cols-2 gap-4 md:gap-6">
                            {/* Tall Image */}
                            <div className="col-span-1 h-full rounded-3xl overflow-hidden shadow-2xl relative group">
                                <img
                                    src={doctor3}
                                    alt="Senior Eye Specialist"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                    <span className="text-white font-bold text-lg">Senior Consultants</span>
                                </div>
                            </div>

                            {/* Stacked Images */}
                            <div className="col-span-1 h-full flex flex-col gap-4 md:gap-6">
                                <div className="flex-1 rounded-3xl overflow-hidden shadow-xl relative group">
                                    <img
                                        src={doctor1}
                                        alt="Eye Examination"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                                        <span className="text-white font-medium">Eye Examinations</span>
                                    </div>
                                </div>
                                <div className="flex-1 rounded-3xl overflow-hidden shadow-xl relative group">
                                    <img
                                        src={doctor2}
                                        alt="Consultation"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                                        <span className="text-white font-medium">Specialist Care</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <div className="w-full flex-none">
                <Footer />
            </div>
        </div>
    );
};


export default MeetDoctor;
