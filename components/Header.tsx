
import React from 'react';

const navItems = [
  { en: 'INTRO', cn: '简介', id: 'intro' },
  { en: 'COMPANY NEWS', cn: '公司动态', id: 'news' },
  { en: 'TEAM', cn: '核心员工', id: 'team' },
  { en: 'CAREERS', cn: '加入我们', id: 'careers' },
];

interface HeaderProps {
  activePage: string;
  onNavigate: (pageId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activePage, onNavigate }) => {
  return (
    <header className="absolute top-0 left-0 p-8 w-full flex items-center justify-between z-20 pointer-events-auto">
      {/* Brand Section: Logo + Text (Left Side) */}
      <div 
        className="flex items-center gap-4 cursor-pointer group"
        onClick={() => onNavigate('intro')}
      >
        {/* Custom SVG Logo */}
        <div className="relative w-10 h-10 shrink-0 transition-transform duration-300 group-hover:scale-105">
           <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]">
              {/* Outer Ring */}
              <circle cx="50" cy="50" r="45" stroke="#3b82f6" strokeWidth="5" className="opacity-100" />
              {/* Inner Geometric Shape (Triangle Split) */}
              <path d="M45 25L25 75H40L45 60L50 75H75L45 25Z" fill="#3b82f6" stroke="#3b82f6" strokeWidth="2" strokeLinejoin="round" className="opacity-90" />
              {/* Tech Accent */}
              <path d="M60 50L75 75" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" className="opacity-0" />
           </svg>
           
           {/* Ambient Glow */}
           <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* Company Name Text */}
        <div className="flex flex-col justify-center">
            <h2 className="text-[1.2rem] md:text-[1.3rem] font-['Press_Start_2P'] text-cyan-50 leading-tight mb-1.5 group-hover:text-cyan-400 transition-colors duration-300 drop-shadow-sm">
                OceanChain WEB3 company
            </h2>
            <span className="text-sm text-gray-400 font-bold tracking-widest leading-none group-hover:text-gray-300 transition-colors duration-300">
                洋链数据服务有限公司
            </span>
        </div>
      </div>

      {/* Navigation Items (Right Side) */}
      <nav>
        <ul className="flex flex-row items-center gap-10">
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <li
                key={item.id}
                className="group/nav cursor-pointer flex flex-col items-center gap-1.5 relative"
                onClick={() => onNavigate(item.id)}
              >
                {/* English Main Title */}
                <span
                  className={`text-[0.7rem] md:text-[0.8rem] font-['Press_Start_2P'] uppercase tracking-tight transition-all duration-300 ${
                    isActive
                      ? 'text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]'
                      : 'text-gray-400 group-hover/nav:text-gray-200'
                  }`}
                >
                  {item.en}
                </span>

                {/* Chinese Subtitle */}
                <span
                  className={`text-[10px] font-bold tracking-widest transition-all duration-300 ${
                    isActive
                      ? 'text-cyan-700'
                      : 'text-gray-700 group-hover/nav:text-gray-500'
                  }`}
                  style={{ fontFamily: 'system-ui, sans-serif' }}
                >
                  {item.cn}
                </span>

                {/* Glowing Underline */}
                <div
                  className={`absolute -bottom-2 left-0 h-[2px] w-full rounded-full transition-all duration-300 ease-out transform origin-center ${
                    isActive
                      ? 'bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,1)] opacity-100 scale-x-100'
                      : 'bg-transparent opacity-0 scale-x-0'
                  }`}
                />
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
};
