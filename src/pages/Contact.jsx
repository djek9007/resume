import React from 'react';
import { personalInfo } from '../data';

const Contact = () => {
    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 border-b-2 border-primary w-fit pb-1 mb-8">Контакты</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Info Cards */}
                <div className="space-y-4">
                    <div className="p-4 bg-gray-50 rounded-xl flex items-center gap-4 border border-gray-100">
                        <div className="text-primary font-bold text-xl w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                        </div>
                        <div>
                            <p className="text-xs text-gray-400 uppercase font-semibold">Телефон</p>
                            <p className="text-gray-700 font-medium">{personalInfo.phone}</p>
                        </div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl flex items-center gap-4 border border-gray-100">
                        <div className="text-primary font-bold text-xl w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                        </div>
                        <div>
                            <p className="text-xs text-gray-400 uppercase font-semibold">Email</p>
                            <p className="text-gray-700 font-medium break-all">{personalInfo.email}</p>
                        </div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl flex items-center gap-4 border border-gray-100">
                        <div className="text-primary font-bold text-xl w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                        </div>
                        <div>
                            <p className="text-xs text-gray-400 uppercase font-semibold">Локация</p>
                            <p className="text-gray-700 font-medium">{personalInfo.location}</p>
                        </div>
                    </div>
                </div>

                {/* Social Links (Replacing Map & Form) */}
                <div className="flex flex-col gap-4">
                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 h-full flex flex-col justify-center">
                        <h3 className="text-xl font-bold text-gray-800 mb-6">Связаться со мной</h3>
                        <div className="space-y-4">
                            <a
                                href={personalInfo.socials.whatsapp}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-3 w-full p-4 bg-[#25D366] text-white rounded-xl hover:opacity-90 transition-opacity shadow-sm"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M16.95 14.4a1.59 1.59 0 0 1 0 2.25l-2.08 2.08a1.59 1.59 0 0 1-2.25 0 28.36 28.36 0 0 1-7.14-7.14 1.59 1.59 0 0 1 0-2.25l2.08-2.08a1.59 1.59 0 0 1 2.25 0" /></svg>
                                <span className="font-bold text-lg">Написать в WhatsApp</span>
                            </a>

                            <a
                                href={personalInfo.socials.telegram}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-3 w-full p-4 bg-[#0088cc] text-white rounded-xl hover:opacity-90 transition-opacity shadow-sm"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>
                                <span className="font-bold text-lg">Написать в Telegram</span>
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Contact;
