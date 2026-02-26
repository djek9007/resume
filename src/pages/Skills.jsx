import React from 'react';
import { resumeData } from '../data';

const Skills = () => {
    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-800 border-b-2 border-primary w-fit pb-1 mb-8">Навыки</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {resumeData.skillsData.map((item, index) => {
                    const Icon = item.icon;
                    return (
                        <div key={index} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                                <Icon size={24} />
                            </div>
                            <h4 className="text-lg font-bold text-gray-800 mb-2">{item.title}</h4>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    );
                })}
            </div>

        </div>
    );
};

export default Skills;
