
import React from 'react';
import type { Video, User, Audio } from '../types';
import { formatNumber, CheckmarkIcon } from '../constants';

interface VideoActionsProps {
  video: Video;
  onSelectUser: (user: User) => void;
  loggedInUser: User;
  onToggleObserve: (user: User) => void;
  onVideoReaction: (videoId: number, reaction: string | undefined) => void;
  onOpenShareMenu: () => void;
  onOpenCommentsMenu: () => void;
  onSelectAudio: (audio: Audio) => void;
}

const ActionButton = ({ icon, label, onClick, colorClass = "text-white" }: { icon: React.ReactNode, label: string, onClick?: () => void, colorClass?: string }) => (
    <button onClick={onClick} className="flex flex-col items-center gap-1.5 group">
        <div className={`w-12 h-12 lg:w-14 lg:h-14 flex items-center justify-center bg-white/10 lg:bg-white/5 backdrop-blur-xl rounded-full group-hover:bg-white/20 transition-all duration-300 shadow-lg ${colorClass}`}>
            {icon}
        </div>
        <span className="text-[11px] lg:text-[12px] font-black drop-shadow-lg text-white uppercase tracking-tighter">{label}</span>
    </button>
);

const VideoActions: React.FC<VideoActionsProps> = ({ video, onSelectUser, loggedInUser, onToggleObserve, onVideoReaction, onOpenShareMenu, onOpenCommentsMenu, onSelectAudio }) => {
    const iconClasses = "w-7 h-7 lg:w-8 lg:h-8";
    const isObserving = loggedInUser.observing.includes(video.user.username);
    const isOwnProfile = loggedInUser.username === video.user.username;

    const handleLikeClick = () => {
        onVideoReaction(video.id, '❤️');
    };

    const musicCover = video.musicCoverUrl || video.audio?.coverUrl;

  return (
    <div className="flex flex-col items-center gap-6 py-4 px-2">
        {/* Profile Section */}
        <div className="relative mb-3">
            <button onClick={() => onSelectUser(video.user)} className="group relative">
                <div className="absolute -inset-1 bg-gradient-to-tr from-cyan-400 to-purple-600 rounded-full blur opacity-40 group-hover:opacity-100 transition duration-500"></div>
                <img src={video.user.avatar} alt={video.user.username} className="relative w-12 h-12 lg:w-14 lg:h-14 rounded-full border-2 border-white/20 object-cover shadow-2xl"/>
            </button>
            {!isOwnProfile && (
                <button 
                    onClick={() => onToggleObserve(video.user)}
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-5 h-5 bg-[#fe2c55] rounded-full flex items-center justify-center text-white border-2 border-black transition-transform duration-200 hover:scale-125 z-10"
                >
                    {isObserving ? (
                        <CheckmarkIcon className="w-3 h-3" />
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}><path d="M12 4v16m8-8H4" /></svg>
                    )}
                </button>
            )}
        </div>
      
        {/* Actions Stack */}
        <div className="flex flex-col gap-5 lg:gap-7">
             <button 
                className="flex flex-col items-center gap-1.5 group"
                onClick={handleLikeClick}
            >
                <div className="w-12 h-12 lg:w-14 lg:h-14 flex items-center justify-center bg-white/10 lg:bg-white/5 backdrop-blur-xl rounded-full group-hover:scale-110 transition-all shadow-lg">
                     <svg xmlns="http://www.w3.org/2000/svg" className={`${iconClasses} transition-colors ${video.myReaction === '❤️' ? 'text-red-500 fill-red-500' : 'text-white'}`} viewBox="0 0 24 24" fill={video.myReaction === '❤️' ? 'currentColor' : 'none'} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                     </svg>
                </div>
                <span className="text-[11px] lg:text-[12px] font-black text-white drop-shadow-lg">{formatNumber(video.likes)}</span>
            </button>

            <ActionButton 
                onClick={onOpenCommentsMenu}
                label={formatNumber(video.comments)}
                icon={<svg xmlns="http://www.w3.org/2000/svg" className={iconClasses} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12c0 1.93.55 3.73 1.5 5.25L2 22l4.75-1.5c1.52.95 3.32 1.5 5.25 1.5 5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.61 0-3.11-.46-4.39-1.26l-.31-.19-2.58.81.81-2.58-.19-.31C4.46 15.11 4 13.61 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z"/></svg>}
            />
            
            <ActionButton 
                onClick={onOpenShareMenu}
                label={formatNumber(video.shares)}
                icon={<svg xmlns="http://www.w3.org/2000/svg" className={iconClasses} fill="currentColor" viewBox="0 0 24 24"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/></svg>}
            />
        </div>
        
        {/* Music Disc */}
        {musicCover && (
            <div className="mt-4 lg:mt-6">
                <button 
                    onClick={() => video.audio && onSelectAudio(video.audio)}
                    className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-black border-[3px] border-white/10 p-[2px] animate-[spin_8s_linear_infinite] flex items-center justify-center relative shadow-2xl"
                >
                    <img src={musicCover} alt="audio track" className="w-full h-full rounded-full object-cover"/>
                    <div className="absolute w-2.5 h-2.5 bg-black rounded-full z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/20"></div>
                </button>
            </div>
        )}
    </div>
  );
};

export default VideoActions;
