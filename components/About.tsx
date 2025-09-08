
import React, { useState, useEffect } from 'react';
import Section from './Section';
import { CodeIcon, BrushIcon, FilmIcon, DocumentDownloadIcon, PaperAirplaneIcon, PencilIcon } from './Icons';
import { useAuth } from './AuthContext';
import type { AboutData, TimelineItem } from '../types';
import EditAboutModal from './EditAboutModal';

const initialAboutData: AboutData = {
    avatarUrl: "https://placehold.co/300x300/8b5cf6/FFFFFF/png?text=AS",
    description: "I am Avinash Sharma, a passionate <Highlight>Frontend Developer</Highlight> and Creative Designer from Bihar, India. Currently pursuing B.Com from IGNOU, I specialize in creating modern, responsive, and visually appealing websites.",
    cvUrl: "#_", // Placeholder
    timeline: [
        { id: '1', year: '2022', event: 'Passed 10th Grade' },
        { id: '2', year: '2024', event: 'Passed 12th Grade' },
        { id: '3', year: '2024 - 2027', event: 'B.Com & Coding Journey' },
    ]
};


const About: React.FC = () => {
    const { isAdmin } = useAuth();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [aboutData, setAboutData] = useState<AboutData>(initialAboutData);

     useEffect(() => {
        try {
            const storedData = localStorage.getItem('aboutData');
            if (storedData) {
                setAboutData(JSON.parse(storedData));
            } else {
                setAboutData(initialAboutData);
                localStorage.setItem('aboutData', JSON.stringify(initialAboutData));
            }
        } catch (error) {
            console.error("Failed to parse about data from localStorage", error);
            setAboutData(initialAboutData);
        }
    }, []);

    const handleSave = (newData: AboutData) => {
        setAboutData(newData);
        localStorage.setItem('aboutData', JSON.stringify(newData));
        setIsModalOpen(false);
    };
    
    const Highlight = ({ children }: { children: React.ReactNode }) => (
        <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400">
            {children}
        </span>
    );
    
    // A simple parser for the description to handle the <Highlight> component
    const ParsedDescription = ({ text }: { text: string }) => {
        const parts = text.split(/<Highlight>(.*?)<\/Highlight>/g);
        return (
            <>
                {parts.map((part, i) => 
                    i % 2 === 1 ? <Highlight key={i}>{part}</Highlight> : part
                )}
            </>
        );
    };


    const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <Section id="about" title="About Me">
             {isAdmin && (
                <div className="absolute top-0 right-0 -mt-8">
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-white/10 border border-gray-700 rounded-lg transition-all duration-300 hover:bg-white/20 hover:scale-105"
                        title="Edit About Section"
                        aria-label="Edit About Section"
                    >
                        <PencilIcon className="h-5 w-5" />
                        Edit About
                    </button>
                </div>
            )}
            <style>{`
                @keyframes pulse-glow {
                    0%, 100% { box-shadow: 0 0 25px rgba(139,92,246,0.6); }
                    50% { box-shadow: 0 0 40px rgba(139,92,246,0.9); }
                }
                .avatar-glow {
                    animation: pulse-glow 4s ease-in-out infinite;
                }
            `}</style>
            <div className="p-8 bg-white/5 rounded-2xl border border-gray-800 backdrop-blur-md shadow-2xl shadow-black/20">
                <div className="grid md:grid-cols-3 gap-8 md:gap-12 items-center">
                    {/* Avatar Column */}
                    <div className="md:col-span-1 flex justify-center">
                        <div className="relative w-48 h-48 lg:w-56 lg:h-56">
                            <div className="absolute inset-0 rounded-full bg-purple-500/20 blur-2xl"></div>
                            <img 
                                src={aboutData.avatarUrl}
                                alt="Avinash Sharma Avatar"
                                className="relative w-full h-full object-cover rounded-full border-4 border-purple-500 avatar-glow brightness-95"
                            />
                        </div>
                    </div>

                    {/* Content Column */}
                    <div className="md:col-span-2 space-y-6 text-gray-300">
                        <p className="text-lg leading-relaxed">
                            <ParsedDescription text={aboutData.description} />
                        </p>
                        <div className="flex flex-wrap gap-x-6 gap-y-3">
                            <span className="flex items-center gap-2"><CodeIcon /> Web Development</span>
                            <span className="flex items-center gap-2"><BrushIcon /> UI Design</span>
                            <span className="flex items-center gap-2"><FilmIcon /> Video Editing</span>
                        </div>
                        <p className="italic">“Turning ideas into reality through code & creativity ✨”</p>
                        
                        {/* Timeline */}
                        <div className="space-y-2 pt-2">
                             <h3 className="font-semibold text-white">My Journey</h3>
                             {aboutData.timeline.map((item) => (
                                 <div key={item.id} className="flex items-center text-sm">
                                     <span className="w-24 font-mono text-purple-400">{item.year}</span>
                                     <span>- {item.event}</span>
                                 </div>
                             ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <a 
                                href={aboutData.cvUrl}
                                download
                                className="flex items-center justify-center gap-2 px-6 py-3 font-semibold text-white bg-white/10 border border-gray-700 rounded-lg transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/30"
                            >
                                <DocumentDownloadIcon />
                                Download CV
                            </a>
                            <a 
                                href="#contact"
                                onClick={handleContactClick}
                                className="flex items-center justify-center gap-2 px-6 py-3 font-semibold text-white bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/50"
                            >
                                <PaperAirplaneIcon />
                                Contact Me
                            </a>
                        </div>
                    </div>
                </div>
            </div>
             <EditAboutModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSave}
                currentData={aboutData}
            />
        </Section>
    );
};

export default About;
