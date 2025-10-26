import { Package, Code, Heart, Github, Linkedin, Mail } from 'lucide-react';

const About = () => {
    const features = [
        'Full CRUD Operations',
        'Responsive Design',
        'Local Storage Persistence',
        'Real-time Statistics',
        'Search & Filter',
        'Multiple View Modes',
        'Low Stock Alerts',
        'Data Export',
    ];

    const techStack = [
        { name: 'React', description: 'UI Library' },
        { name: 'Vite', description: 'Build Tool' },
        { name: 'Tailwind CSS', description: 'Styling' },
        { name: 'React Router', description: 'Routing' },
        { name: 'Lucide React', description: 'Icons' },
        { name: 'Local Storage', description: 'Data Persistence' },
    ];

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">About This Project</h1>
                <p className="text-gray-600">Learn more about the Inventory Management System.</p>
            </div>

            {/* Hero Section */}
            <div className="bg-gradient-to-br from-primary to-secondary rounded-xl shadow-lg p-8 mb-8 text-white">
                <div className="flex items-center justify-center mb-6">
                    <div className="bg-white/20 p-4 rounded-full">
                        <Package size={48} />
                    </div>
                </div>
                <h2 className="text-3xl font-bold text-center mb-4">Inventory Management System</h2>
                <p className="text-center text-white/90 max-w-2xl mx-auto text-lg">
                    A modern, responsive web application built with React to help businesses efficiently manage
                    their product inventory with real-time tracking and analytics.
                </p>
            </div>

            {/* Features Grid */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                    <Code className="mr-3 text-primary" size={28} />
                    Key Features
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-orange-50 rounded-lg p-4 border-l-4 border-primary">
                            <p className="font-medium text-gray-800">{feature}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Tech Stack */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Technology Stack</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {techStack.map((tech, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                            <p className="font-bold text-gray-800 mb-1">{tech.name}</p>
                            <p className="text-sm text-gray-600">{tech.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Developer Section */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">About the Developer</h3>
                <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
                    <div className="w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white text-4xl font-bold">
                        OM
                    </div>
                    <div className="flex-1 text-center md:text-left">
                        <h4 className="text-2xl font-bold text-gray-800 mb-2">Oliver Musca Jr.</h4>
                        <p className="text-primary font-semibold mb-3">Full Stack Developer</p>
                        <p className="text-gray-600 mb-4">
                            Passionate about creating intuitive and efficient web applications.
                            This inventory management system showcases modern frontend development practices
                            with React, responsive design, and user-friendly interfaces.
                        </p>
                        <div className="flex space-x-3 justify-center md:justify-start">
                            <a href="#" className="bg-gray-100 hover:bg-gray-200 p-3 rounded-lg transition-colors">
                                <Github size={20} className="text-gray-700" />
                            </a>
                            <a href="#" className="bg-gray-100 hover:bg-gray-200 p-3 rounded-lg transition-colors">
                                <Linkedin size={20} className="text-gray-700" />
                            </a>
                            <a href="#" className="bg-gray-100 hover:bg-gray-200 p-3 rounded-lg transition-colors">
                                <Mail size={20} className="text-gray-700" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Purpose Section */}
            <div className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-xl shadow-md p-6">
                <div className="flex items-start space-x-4">
                    <Heart className="text-red-500 mt-1" size={24} />
                    <div>
                        <h3 className="text-xl font-bold text-gray-800 mb-3">Project Purpose</h3>
                        <p className="text-gray-700 leading-relaxed mb-3">
                            This project was created as a portfolio piece to demonstrate proficiency in:
                        </p>
                        <ul className="space-y-2 text-gray-700">
                            <li className="flex items-start">
                                <span className="text-primary mr-2">•</span>
                                <span>Modern React development with hooks (useState, useEffect)</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-primary mr-2">•</span>
                                <span>Component-based architecture and code organization</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-primary mr-2">•</span>
                                <span>Responsive design using Tailwind CSS</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-primary mr-2">•</span>
                                <span>Client-side routing with React Router</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-primary mr-2">•</span>
                                <span>State management and local storage integration</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-primary mr-2">•</span>
                                <span>Creating intuitive and user-friendly interfaces</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;