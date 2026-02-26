
import React from 'react';
import { Facebook, Youtube, Instagram, Phone, Send, Download, Linkedin } from 'lucide-react';

const Sidebar = ({ personalInfo }) => {

    const handleDownloadPDF = () => {
        // Простая ссылка на готовый PDF файл
        const link = document.createElement('a');
        link.href = '/resume.pdf'; // Путь к вашему готовому PDF файлу
        link.download = `${personalInfo.name}_Резюме.pdf`;
        link.click();
    };

    return (
        <aside className="w-full md:w-[380px] bg-primary text-white flex flex-col items-center p-8 md:p-10 shrink-0 relative z-20 md:rounded-l-3xl overflow-hidden text-center shadow-lg md:shadow-none h-auto">

            {/* Background decoration */}
            <div className="absolute top-[-20%] left-[-20%] w-[150%] h-[50%] bg-white opacity-5 transform -rotate-12 rounded-full pointer-events-none"></div>

            <div className="w-full flex flex-col items-center relative z-10">

                {/* Profile Image */}
                <div className="w-44 h-44 md:w-52 md:h-52 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl mb-6 relative bg-white/10">
                    <img
                        src={personalInfo.avatar}
                        alt={personalInfo.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.parentNode.innerHTML = `<div class="w-full h-full flex items-center justify-center bg-white/20 text-4xl font-bold">${personalInfo.name.charAt(0)}</div>`;
                        }}
                    />
                </div>

                {/* Name & Role */}
                <h1 className="text-2xl md:text-3xl font-bold mb-2 tracking-wide text-white drop-shadow-md">{personalInfo.fullName}</h1>
                <br />

                {/* Socials (Moved UP) */}
                <div className="flex gap-3 mb-6 flex-wrap justify-center">
                    {personalInfo.socials.facebook && (
                        <a href={personalInfo.socials.facebook} target="_blank" className="w-9 h-9 flex items-center justify-center bg-white/20 rounded-full hover:bg-white hover:text-primary transition-all duration-300 hover:scale-110">
                            <Facebook size={16} />
                        </a>
                    )}
                    {personalInfo.socials.youtube && (
                        <a href={personalInfo.socials.youtube} target="_blank" className="w-9 h-9 flex items-center justify-center bg-white/20 rounded-full hover:bg-white hover:text-primary transition-all duration-300 hover:scale-110">
                            <Youtube size={16} />
                        </a>
                    )}
                    {personalInfo.socials.instagram && (
                        <a href={personalInfo.socials.instagram} target="_blank" className="w-9 h-9 flex items-center justify-center bg-white/20 rounded-full hover:bg-white hover:text-primary transition-all duration-300 hover:scale-110">
                            <Instagram size={16} />
                        </a>
                    )}
                    {personalInfo.socials.whatsapp && (
                        <a href={personalInfo.socials.whatsapp} target="_blank" className="w-9 h-9 flex items-center justify-center bg-white/20 rounded-full hover:bg-white hover:text-primary transition-all duration-300 hover:scale-110">
                            <Phone size={16} />
                        </a>
                    )}
                    {personalInfo.socials.telegram && (
                        <a href={personalInfo.socials.telegram} target="_blank" className="w-9 h-9 flex items-center justify-center bg-white/20 rounded-full hover:bg-white hover:text-primary transition-all duration-300 hover:scale-110">
                            <Send size={16} />
                        </a>
                    )}
                    {personalInfo.socials.linkedin && (
                        <a href={personalInfo.socials.linkedin} target="_blank" className="w-9 h-9 flex items-center justify-center bg-white/20 rounded-full hover:bg-white hover:text-primary transition-all duration-300 hover:scale-110">
                            <Linkedin size={16} />
                        </a>
                    )}
                </div>

                {/* Download CV Button (Moved UP) */}
                <button
                    onClick={handleDownloadPDF}
                    className="border-2 border-white/50 text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-primary transition-all duration-300 uppercase text-xs tracking-wider flex items-center gap-2 mb-8 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 cursor-pointer"
                >
                    СКАЧАТЬ РЕЗЮМЕ <Download size={16} />
                </button>

                {/* Separator */}
                <div className="w-3/4 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent mb-8"></div>

                {/* Info List */}
                <div className="w-full space-y-4 text-left pl-2">
                    <div className="flex items-center gap-3 group">
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-colors">
                            <span className="font-bold text-xs">WWW</span>
                        </div>
                        <div>
                            <span className="block opacity-70 text-[10px] uppercase tracking-wider">Сайт</span>
                            <span className="font-medium text-sm truncate">hello-olzhas.kz</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 group">
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-colors">
                            <span className="font-bold text-xs">@</span>
                        </div>
                        <div>
                            <span className="block opacity-70 text-[10px] uppercase tracking-wider">Email</span>
                            <span className="font-medium text-sm truncate" title={personalInfo.email}>{personalInfo.email}</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 group">
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-colors">
                            <Phone size={14} />
                        </div>
                        <div>
                            <span className="block opacity-70 text-[10px] uppercase tracking-wider">Телефон</span>
                            <span className="font-medium text-sm truncate">{personalInfo.phone}</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 group">
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-colors">
                            <span className="font-bold text-xs">BD</span>
                        </div>
                        <div>
                            <span className="block opacity-70 text-[10px] uppercase tracking-wider">День рождения</span>
                            <span className="font-medium text-sm">{personalInfo.birthday}</span>
                        </div>
                    </div>
                </div>

            </div>

        </aside>
    );
};

export default Sidebar;
