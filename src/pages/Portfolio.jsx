import React from 'react';
import { portfolioData } from '../data';
import { ExternalLink, Folder } from 'lucide-react';

const Portfolio = () => {
    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 border-b-2 border-primary w-fit pb-1 mb-8">Проекты</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {portfolioData.map((item, index) => (
                    <div key={index} className="group relative bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full">

                        {/* Card Content */}
                        <div className="p-6 flex flex-col flex-1 relative z-10">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-primary/10 text-primary rounded-lg">
                                    <Folder size={24} />
                                </div>
                                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 border border-gray-100 px-2 py-1 rounded-md">
                                    {item.category}
                                </span>
                            </div>

                            <h4 className="font-bold text-xl text-gray-800 mb-2 group-hover:text-primary transition-colors">
                                {item.title}
                            </h4>
                            <p className="text-gray-500 text-sm mb-6 flex-1">
                                {item.description}
                            </p>

                            <a
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-primary transition-colors mt-auto"
                            >
                                Перейти на сайт <ExternalLink size={14} />
                            </a>
                        </div>

                        {/* Decorative gradient on hover */}
                        <div className="absolute inset-x-0 bottom-0 h-1 bg-gray-100 group-hover:bg-primary transition-all duration-500"></div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Portfolio;
