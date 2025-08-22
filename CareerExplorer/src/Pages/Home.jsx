import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="min-h-screen flex flex-col">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-gray-50 to-gray-100 py-20 px-6">
                <div className="container mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                        Discover Your Ideal <span className="text-black">Career Path</span>
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
                        Take our personalized career assessment and explore opportunities tailored to your skills, interests, and personality.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link 
                            to="/career-test" 
                            className="bg-black hover:bg-gray-900 text-white font-bold py-3 px-8 rounded-md transition duration-300"
                        >
                            Take Career Test
                        </Link>
                        <Link 
                            to="/explore-careers" 
                            className="bg-white hover:bg-gray-100 text-black font-bold py-3 px-8 border border-black rounded-md transition duration-300"
                        >
                            Explore Careers
                        </Link>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-16 px-6 bg-white">
                <div className="container mx-auto">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
                        How CareerExplorer Helps You
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="bg-gray-50 p-6 rounded-lg shadow-sm hover:shadow-md transition duration-300">
                            <div className="text-black mb-4">
                                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-800">Personalized Assessment</h3>
                            <p className="text-gray-600">
                                Our scientifically-backed career test analyzes your skills, interests, and wishes to recommend suitable career paths.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="bg-gray-50 p-6 rounded-lg shadow-sm hover:shadow-md transition duration-300">
                            <div className="text-black mb-4">
                                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-800">Industry Insights</h3>
                            <p className="text-gray-600">
                                Access up-to-date information about salary expectations, job growth, and required qualifications for various careers.
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="bg-gray-50 p-6 rounded-lg shadow-sm hover:shadow-md transition duration-300">
                            <div className="text-black mb-4">
                                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-800">Career Resources</h3>
                            <p className="text-gray-600">
                                Explore educational pathways, skill-building opportunities, and networking resources to help you achieve your career goals.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-16 px-6 bg-gray-50">
                <div className="container mx-auto">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
                        Success Stories
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Testimonial 1 */}
                        <div className="bg-white p-8 rounded-lg shadow-sm">
                            <p className="text-gray-600 italic mb-6">
                                "The career assessment was incredibly accurate! It helped me discover my passion for UX design, which I hadn't previously considered. Now I'm studying design and couldn't be happier."
                            </p>
                            <div className="flex items-center">
                                <div className="w-12 h-12 rounded-full bg-gray-300 mr-4 overflow-hidden">
                                    <img src="/public/images/lady.jpg" alt="Sarah J." className="w-full h-full object-cover" /> 
                                </div>
                                <div>
                                    <p className="font-bold text-gray-800">Sarah J.</p>
                                    <p className="text-gray-500">UX Design Student</p>
                                </div>
                            </div>
                        </div>

                        {/* Testimonial 2 */}
                        <div className="bg-white p-8 rounded-lg shadow-sm">
                            <p className="text-gray-600 italic mb-6">
                                "I was torn between several career paths. CareerExplorer helped me understand my strengths and values, leading me to a fulfilling career in environmental science."
                            </p>
                            <div className="flex items-center">
                                <div className="w-12 h-12 rounded-full bg-gray-300 mr-4 overflow-hidden">
                                    <img src="public/images/man.jpg" alt="Michael T." className="w-full h-full object-cover" /> 
                                </div>
                                <div>
                                    <p className="font-bold text-gray-800">Michael T.</p>
                                    <p className="text-gray-500">Environmental Scientist</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
