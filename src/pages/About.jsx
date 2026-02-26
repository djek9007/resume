import React from 'react';
import { aboutData } from '../data';
import { Award, Rocket, CheckCircle } from 'lucide-react';

const About = () => {
    return (
        <div className="space-y-10">

            {/* Introduction */}
            <section>
                <h2 className="text-3xl font-bold text-gray-800 border-b-2 border-primary w-fit pb-1 mb-6">Обо мне</h2>
                <div className="flex flex-col gap-6">
                    <div className="text-gray-600 leading-relaxed text-base">
                        <p className="mb-4 text-lg font-medium text-gray-800">{aboutData.intro}</p>
                        <p>{aboutData.description}</p>
                    </div>

                    {/* Key Achievements Box */}
                    <div className="bg-gray-50 border border-gray-100 p-6 rounded-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                            <Award size={100} />
                        </div>
                        <h4 className="text-lg font-bold mb-4 flex items-center gap-2 text-primary">
                            <Award /> Ключевые достижения
                        </h4>
                        <ul className="space-y-3">
                            {aboutData.achievements.map((item, index) => (
                                <li key={index} className="flex gap-3">
                                    <div className="mt-1 text-primary shrink-0">
                                        <Rocket size={18} />
                                    </div>
                                    <div>
                                        <span className="font-bold text-gray-800">{item.title}:</span> <span className="text-gray-600 text-sm">{item.description}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Services Breakdown */}
            

        </div>
    );
};

export default About;
