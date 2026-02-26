import React from 'react';
import { resumeData } from '../data';
import { BookOpen, Briefcase } from 'lucide-react';

const Resume = () => {
    return (
        <div className="space-y-10">

            <section>
                <h2 className="text-3xl font-bold text-gray-800 border-b-2 border-primary w-fit pb-1 mb-8">Резюме</h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Education */}
                    <div>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-primary/10 rounded-lg text-primary"><BookOpen size={24} /></div>
                            <h3 className="text-2xl font-bold text-gray-800">Образование</h3>
                        </div>
                        <div className="space-y-6 relative border-l border-gray-200 ml-4 pl-8">
                            {resumeData.education.map((item, index) => (
                                <div key={index} className="relative">
                                    <span className="absolute -left-[39px] w-5 h-5 bg-white border-2 border-primary rounded-full top-1"></span>
                                    <div className="text-xs text-gray-500 bg-gray-100 inline-block px-2 py-1 rounded mb-2">{item.year}</div>
                                    <h4 className="text-lg font-bold text-gray-800">{item.title}</h4>
                                    <p className="text-sm text-gray-500 mb-2">{item.institution}</p>
                                    <p className="text-gray-600 text-sm whitespace-pre-line">{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Experience */}
                    <div>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-primary/10 rounded-lg text-primary"><Briefcase size={24} /></div>
                            <h3 className="text-2xl font-bold text-gray-800">Опыт работы</h3>
                        </div>
                        <div className="space-y-6 relative border-l border-gray-200 ml-4 pl-8">
                            {resumeData.experience.map((item, index) => (
                                <div key={index} className="relative">
                                    <span className="absolute -left-[39px] w-5 h-5 bg-white border-2 border-primary rounded-full top-1"></span>
                                    <div className="text-xs text-gray-500 bg-gray-100 inline-block px-2 py-1 rounded mb-2">{item.year}</div>
                                    <h4 className="text-lg font-bold text-gray-800">{item.title}</h4>
                                    <p className="text-sm text-gray-500 mb-2">{item.company}</p>
                                    <p className="text-gray-600 text-sm whitespace-pre-line">{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>

            {/* Skills */}
            <section>
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Навыки</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    {resumeData.skills.map((skill, index) => (
                        <div key={index}>
                            <div className="flex justify-between mb-1">
                                <span className="font-medium text-gray-700">{skill.name}</span>
                                <span className="text-gray-500 text-sm">{skill.level}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className="bg-primary h-2 rounded-full transition-all duration-1000"
                                    style={{ width: `${skill.level}%` }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    );
};

export default Resume;
