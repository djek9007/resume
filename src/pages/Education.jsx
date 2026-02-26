import React from 'react';
import { resumeData } from '../data';
import { BookOpen } from 'lucide-react';

const Education = () => {
    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-800 border-b-2 border-primary w-fit pb-1 mb-8">Образование</h2>

            <div className="space-y-8 relative border-l-2 border-primary/20 ml-3 pl-8 pb-4">
                {resumeData.education.map((item, index) => (
                    <div key={index} className="relative">
                        {/* Dot on timeline */}
                        <span className="absolute -left-[41px] w-5 h-5 bg-white border-4 border-primary rounded-full top-1 shadow-sm"></span>

                        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
                            <div className="flex flex-wrap items-center justify-between mb-2 gap-2">
                                <h4 className="text-xl font-bold text-primary">{item.title}</h4>
                                <div className="text-xs font-bold text-white bg-primary px-3 py-1 rounded-full">{item.year}</div>
                            </div>

                            <h5 className="text-md font-semibold text-gray-700 mb-2 flex items-center gap-2">
                                <BookOpen size={16} className="text-gray-400" />
                                {item.institution}
                            </h5>

                            <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Education;
