
import React from 'react';
import { 
  trendingTopics, 
  featuredCommunities, 
  ReelifyLogo, 
  HomeIcon, 
  ShopIcon, 
  ProfileIcon, 
  InboxIcon,
  PhotosIcon,
  SearchIcon,
  ProfileIcon as ObservingIcon
} from '../constants';
import type { Community } from '../types';
import type { View } from '../App';

interface LeftSidebarProps {
  onNavigate: (view: View) => void;
  currentView: View;
}

const NavItem: React.FC<{icon: React.ReactNode, label: string, active: boolean, onClick: () => void}> = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${active ? 'bg-purple-600/20 text-white border-r-4 border-purple-500' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
    <div className={`${active ? 'text-purple-400' : ''}`}>
        {icon}
    </div>
    <span className={`font-bold text-lg ${active ? 'text-white' : ''}`}>{label}</span>
  </button>
);


const LeftSidebar: React.FC<LeftSidebarProps> = ({ onNavigate, currentView }) => {
  return (
    <div className="text-white p-4 space-y-6 bg-[#181520] rounded-2xl h-full flex flex-col border border-white/5">
      <div className="flex items-center mb-2 px-2">
        <ReelifyLogo />
        <h1 className="text-2xl font-black tracking-tighter bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Reelify</h1>
      </div>

      {/* Desktop Upload Button */}
      <button 
        onClick={() => onNavigate('upload')}
        className="w-full bg-gradient-to-r from-cyan-500 via-purple-500 to-fuchsia-600 hover:brightness-110 text-white font-black py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-purple-600/20 transition-all active:scale-95 mb-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
        </svg>
        <span>Upload Content</span>
      </button>

      <nav className="space-y-1">
        <NavItem 
          icon={<HomeIcon className="w-7 h-7" active={currentView === 'feed'} />} 
          label="For You" 
          active={currentView === 'feed'} 
          onClick={() => onNavigate('feed')} 
        />
        <NavItem 
          icon={<SearchIcon className="w-7 h-7" />} 
          label="Explore" 
          active={currentView === 'search'} 
          onClick={() => onNavigate('search')} 
        />
        <NavItem 
          icon={<ObservingIcon className="w-7 h-7" active={currentView === 'observing'} />} 
          label="Observing" 
          active={currentView === 'observing'} 
          onClick={() => onNavigate('observing')} 
        />
        <NavItem 
          icon={<PhotosIcon className="w-7 h-7" />} 
          label="Photos" 
          active={currentView === 'photos'} 
          onClick={() => onNavigate('photos')} 
        />
        <div className="h-px bg-white/5 my-2 mx-4"></div>
        <NavItem 
          icon={<ShopIcon className="w-7 h-7" active={currentView === 'foryou'} />} 
          label="Reelify Shop" 
          active={currentView === 'foryou'} 
          onClick={() => onNavigate('foryou')} 
        />
        <NavItem 
          icon={<InboxIcon className="w-7 h-7" active={currentView === 'inbox' || currentView === 'chat'} />} 
          label="Messages" 
          active={currentView === 'inbox' || currentView === 'chat'} 
          onClick={() => onNavigate('inbox')} 
        />
        <NavItem 
          icon={<ProfileIcon className="w-7 h-7" active={currentView === 'profile'} />} 
          label="My Profile" 
          active={currentView === 'profile'} 
          onClick={() => onNavigate('profile')} 
        />
      </nav>

      <div className="border-t border-white/10 pt-6 flex-grow flex flex-col gap-8 overflow-y-auto scrollbar-hide">
        <div>
            <h3 className="text-xs font-black mb-4 text-gray-500 uppercase tracking-[2px] px-4">Trending</h3>
            <ul className="space-y-1">
                {['#Tech2024', '#CreativeVibes', '#ReelifyLife', '#MusicDaily'].map((topic, index) => (
                    <li key={index} className="px-4 py-2 text-sm text-gray-400 hover:text-cyan-400 hover:bg-white/5 rounded-lg transition-colors cursor-pointer font-bold">{topic}</li>
                ))}
            </ul>
        </div>
        <div>
            <h3 className="text-xs font-black mb-4 text-gray-500 uppercase tracking-[2px] px-4">Popular Creators</h3>
            <ul className="space-y-3 px-2">
            {featuredCommunities.slice(0,3).map((community: Community) => (
                <li key={community.name} className="flex items-center space-x-3 cursor-pointer group p-2 hover:bg-white/5 rounded-xl transition-all">
                    <img src={community.icon} alt={community.name} className="w-9 h-9 rounded-full border border-white/10 group-hover:border-cyan-400 transition-colors" />
                    <span className="font-bold text-sm text-gray-300 group-hover:text-white transition-colors">{community.name}</span>
                </li>
            ))}
            </ul>
        </div>
      </div>
    </div>
  );
};

export default LeftSidebar;
