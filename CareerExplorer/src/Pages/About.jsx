import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div className="min-h-screen flex flex-col">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-gray-50 to-gray-100 py-16 px-6">
                <div className="container mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">About CareerExplorer</h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Guiding students towards fulfilling careers through personalized assessments and comprehensive resources.
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-12 flex-grow">
                {/* Mission Section */}
                <section className="mb-16">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
                        <p className="text-gray-600 mb-8 text-lg">
                            We believe that every student deserves to find a career that aligns with their unique skills, interests, and values. 
                            Our mission is to empower students with the tools and information they need to make informed career decisions and 
                            pursue fulfilling professional goals.
                        </p>

                        <div className="grid md:grid-cols-2 gap-8">
                            {/* Vision */}
                            <div className="bg-white p-6 rounded-lg shadow-sm">
                                <h3 className="text-2xl font-semibold text-gray-800 mb-4">Our Vision</h3>
                                <ul className="space-y-3 text-gray-600">
                                    <li className="flex items-start">
                                        <span className="text-black mr-2">•</span>
                                        <span>Students who were every individual can choose a path with confidence</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-black mr-2">•</span>
                                        <span>Professional fulfillment, growth, and purpose for all</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Values */}
                            <div className="bg-white p-6 rounded-lg shadow-sm">
                                <h3 className="text-2xl font-semibold text-gray-800 mb-4">Our Values</h3>
                                <ul className="space-y-3 text-gray-600">
                                    <li className="flex items-start">
                                        <span className="text-black mr-2">•</span>
                                        <span>Personalization - Tailored recommendations for each individual</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-black mr-2">•</span>
                                        <span>Integrity - Honest, research-backed guidance</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-black mr-2">•</span>
                                        <span>Accessibility - Available to all students regardless of background</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-black mr-2">•</span>
                                        <span>Continuous improvement - Always evolving our tools and resources</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Stats Section */}
                <section className="mb-16 bg-black text-white py-12 px-6 rounded-lg">
                    <div className="max-w-5xl mx-auto">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                            <div className="p-4">
                                <p className="text-4xl font-bold mb-2">10,000+</p>
                                <p className="text-gray-100">Students Helped</p>
                            </div>
                            <div className="p-4">
                                <p className="text-4xl font-bold mb-2">200+</p>
                                <p className="text-gray-100">Career Paths</p>
                            </div>
                            <div className="p-4">
                                <p className="text-4xl font-bold mb-2">1,000+</p>
                                <p className="text-gray-100">Resources</p>
                            </div>
                            <div className="p-4">
                                <p className="text-4xl font-bold mb-2">92%</p>
                                <p className="text-gray-100">Satisfaction Rate</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Team Section */}
                <section className="mb-16">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Team</h2>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {/* Team Member 1 */}
                            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
                                {/* Add team member image */}
                                <div className="w-32 h-32 rounded-full bg-gray-200 mx-auto mb-4 overflow-hidden">
                                    {/* Replace with actual image */}
                                    <img src="public/images/lady.jpg" alt="Sarah Johnson" className="w-full h-full object-cover" /> 
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">Sarah Johnson</h3>
                                <p className="text-black font-medium mb-2">Founder & CEO</p>
                                <p className="text-gray-600 text-sm">
                                    Former senior recruiter with 12 years experience helping students find careers
                                </p>
                            </div>

                            {/* Team Member 2 */}
                            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
                                <div className="w-32 h-32 rounded-full bg-gray-200 mx-auto mb-4 overflow-hidden">
                                  <img src="public/images/man1.jpg" alt="Michael Chen" className="w-full h-full object-cover" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">Michael Chen</h3>
                                <p className="text-black font-medium mb-2">Chief Technology Officer</p>
                                <p className="text-gray-600 text-sm">
                                    Tech leader with expertise in building career assessment platforms
                                </p>
                            </div>

                            {/* Team Member 3 */}
                            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
                                <div className="w-32 h-32 rounded-full bg-gray-200 mx-auto mb-4 overflow-hidden">
                                     <img src="public/images/man2.jpg" alt="Aaron Wilson" className="w-full h-full object-cover" /> 
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">Aaron Wilson</h3>
                                <p className="text-black font-medium mb-2">Head of Research</p>
                                <p className="text-gray-600 text-sm">
                                    Career development psychologist with 8 years research experience
                                </p>
                            </div>

                            {/* Team Member 4 */}
                            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
                                <div className="w-32 h-32 rounded-full bg-gray-200 mx-auto mb-4 overflow-hidden">
                                     <img src="public/images/man3.jpg" alt="David Paul" className="w-full h-full object-cover" /> 
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">David Paul</h3>
                                <p className="text-black font-medium mb-2">Career Development Director</p>
                                <p className="text-gray-600 text-sm">
                                    Former university career counselor with extensive industry connections
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="mb-16">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Frequently Asked Questions</h2>
                        <div className="space-y-6">
                            {/* FAQ Item 1 */}
                            <div className="bg-white p-6 rounded-lg shadow-sm">
                                <h3 className="text-xl font-bold text-gray-800 mb-3">How accurate is the career assessment?</h3>
                                <p className="text-gray-600">
                                    Our assessment is based on extensive research in career development psychology and has been validated through studies with thousands of participants. 
                                    While we can't guarantee perfect accuracy, our test provides reliable guidance to help inform your career exploration.
                                </p>
                            </div>

                            {/* FAQ Item 2 */}
                            <div className="bg-white p-6 rounded-lg shadow-sm">
                                <h3 className="text-xl font-bold text-gray-800 mb-3">Is the assessment free to use?</h3>
                                <p className="text-gray-600">
                                    We offer free access to our basic assessment with general career recommendations. For detailed results, personalized guidance, 
                                    and advanced features, we offer premium plans designed specifically for students.
                                </p>
                            </div>

                            {/* FAQ Item 3 */}
                            <div className="bg-white p-6 rounded-lg shadow-sm">
                                <h3 className="text-xl font-bold text-gray-800 mb-3">How often should I retake the assessment?</h3>
                                <p className="text-gray-600">
                                    We recommend retaking the assessment once a year or when you experience significant changes in your interests or values. 
                                    Your career preferences may evolve over time, especially during formative educational years.
                                </p>
                            </div>

                            {/* FAQ Item 4 */}
                            <div className="bg-white p-6 rounded-lg shadow-sm">
                                <h3 className="text-xl font-bold text-gray-800 mb-3">Can I speak with a career counselor?</h3>
                                <p className="text-gray-600">
                                    Yes, premium members have access to online sessions with certified career counselors who can provide personalized guidance 
                                    based on your assessment results and career goals.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="bg-black text-white py-12 px-6 rounded-lg">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="text-3xl font-bold mb-4">Start Your Career Journey Today</h2>
                        <p className="text-gray-100 mb-8 text-lg">
                            Join thousands of students who have discovered fulfilling career paths with CareerExplorer.
                        </p>
                        <Link 
                            to="/career-test" 
                            className="inline-block bg-white hover:bg-gray-100 text-black font-bold py-3 px-8 rounded-md transition duration-300"
                        >
                            Take Free Assessment
                        </Link>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default About;