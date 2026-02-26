import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo, navItems } from './data';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import About from './pages/About';
import Education from './pages/Education';
import Experience from './pages/Experience';
import Skills from './pages/Skills';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import { Menu, X } from 'lucide-react';

function App() {
    const [activeTab, setActiveTab] = useState('about');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const renderContent = () => {
        switch (activeTab) {
            case 'about': return <About />;
            case 'skills': return <Skills />;
            case 'education': return <Education />;
            case 'experience': return <Experience />;
            case 'portfolio': return <Portfolio />;
            case 'contact': return <Contact />;
            default: return <About />;
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 lg:p-12 md:bg-gradient-to-br md:from-blue-50 md:to-gray-100 overflow-x-hidden">

            {/* Background Shapes */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden hidden md:block">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-200/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-cyan-200/20 rounded-full blur-3xl"></div>
            </div>

            {/* Main Card Container */}
            <div className="relative w-full max-w-[1240px] bg-transparent flex flex-col md:flex-row shadow-2xl rounded-3xl z-10 min-h-[700px]">

                {/* Left Profile Section */}
                <Sidebar personalInfo={personalInfo} />

                {/* Right Content Section */}
                <main className="flex-1 bg-white relative md:rounded-r-3xl overflow-hidden flex flex-col">

                    {/* Simple Main Content Container */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20, position: 'absolute' }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="p-8 md:p-12 h-full overflow-y-auto custom-scrollbar"
                        >
                            {renderContent()}
                        </motion.div>
                    </AnimatePresence>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden fixed top-6 right-6 z-50">
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="bg-primary text-white p-3 rounded-full shadow-lg"
                        >
                            {mobileMenuOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </main>

                {/* Floating Navigation (Desktop) */}
                <Navbar
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    navItems={navItems}
                />

            </div>

            {/* Mobile Navigation Overlay */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center p-8 md:hidden">
                    <div className="space-y-6 text-center">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => {
                                    setActiveTab(item.id);
                                    setMobileMenuOpen(false);
                                }}
                                className={`block text-2xl font-bold ${activeTab === item.id ? 'text-primary' : 'text-gray-600'}`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>
            )}

        </div>
    );
}

export default App;
