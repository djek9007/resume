import React from 'react';
import { resumeData } from '../data';
import { Briefcase } from 'lucide-react';

const Experience = () => {
    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-800 border-b-2 border-primary w-fit pb-1 mb-8">Опыт работы</h2>

            <div className="space-y-10 relative border-l-2 border-primary/20 ml-3 pl-8 pb-4">
                {resumeData.experience.map((item, index) => (
                    <div key={index} className="relative">
                        {/* Dot on timeline */}
                        <span className="absolute -left-[41px] w-5 h-5 bg-white border-4 border-primary rounded-full top-1 shadow-sm"></span>

                        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                                <div>
                                    <h4 className="text-xl font-bold text-gray-800 group-hover:text-primary transition-colors">{item.title}</h4>
                                    <h5 className="text-md text-primary font-medium">{item.company}</h5>
                                </div>
                                <div className="text-xs font-bold text-gray-500 bg-gray-100 px-3 py-1 rounded-full whitespace-nowrap self-start md:self-auto">
                                    {item.year}
                                </div>
                            </div>

                            <div className="text-gray-600 text-sm leading-relaxed whitespace-pre-line pl-4 border-l-2 border-gray-100">
                                {item.description}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Experience;
