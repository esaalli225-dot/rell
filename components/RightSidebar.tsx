
import React from 'react';
import type { Video, User } from '../types';
import { formatNumber, PlayIconSimple } from '../constants';

interface RightSidebarProps {
    allVideos: Video[];
    currentVideoId?: number;
    onVideoSelect: (index: number) => void;
}

const RightSidebar: React.FC<RightSidebarProps> = ({ allVideos, currentVideoId, onVideoSelect }) => {
    // Filter out the currently playing video to show 'Up Next'
    const queueVideos = allVideos.filter(v => v.id !== currentVideoId).slice(0, 8);

    return (
        <div className="text-white p-5 bg-[#181520] rounded-2xl h-full flex flex-col border border-white/5 space-y-6 overflow-hidden">
            
            {/* Header */}
            <div className="flex items-center justify-between mb-2 shrink-0">
                <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
                    Discovery Queue
                </h3>
                <span className="text-[10px] font-bold text-gray-500 uppercase">Up Next</span>
            </div>

            {/* Video Layers Queue */}
            <div className="flex-grow flex flex-col gap-4 overflow-y-auto pr-2 scrollbar-hide">
                {queueVideos.map((video, index) => (
                    <button 
                        key={video.id}
                        onClick={() => onVideoSelect(index)}
                        className="group relative w-full aspect-video rounded-xl overflow-hidden border border-white/5 hover:border-cyan-400/50 transition-all duration-300 shadow-lg hover:shadow-cyan-500/10"
                    >
                        {/* Thumbnail */}
                        <img 
                            src={video.posterUrl} 
                            alt={video.title} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-70 group-hover:opacity-100" 
                        />
                        
                        {/* Overlay Info */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-3 flex flex-col justify-end">
                            <div className="flex items-center gap-2 mb-1">
                                <img src={video.user.avatar} className="w-5 h-5 rounded-full border border-white/20" alt="" />
                                <span className="text-[10px] font-bold text-gray-300 truncate">{video.user.username}</span>
                            </div>
                            <h4 className="text-xs font-black text-white truncate group-hover:text-cyan-400 transition-colors">
                                {video.title}
                            </h4>
                            <div className="flex items-center gap-2 mt-1">
                                <div className="flex items-center gap-1">
                                    <PlayIconSimple className="w-2.5 h-2.5 text-gray-400" />
                                    <span className="text-[9px] text-gray-400 font-bold">{formatNumber(video.likes)}</span>
                                </div>
                            </div>
                        </div>

                        {/* Play Icon on Hover */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="w-10 h-10 bg-cyan-500/80 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/40">
                                <PlayIconSimple className="w-5 h-5 text-white" />
                            </div>
                        </div>
                    </button>
                ))}
            </div>

            {/* Bottom Stats/Tag Section */}
            <div className="pt-4 border-t border-white/5 shrink-0">
                <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-tighter mb-3">Trending Sounds</h4>
                <div className="space-y-2">
                    {allVideos.slice(0, 2).map((v) => (
                        <div key={v.id} className="flex items-center gap-3 p-2 rounded-lg bg-white/5 border border-transparent hover:border-white/10 cursor-pointer group">
                            <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0">
                                <img src={v.audio?.coverUrl} className="w-full h-full object-cover group-hover:rotate-12 transition-transform" alt="" />
                            </div>
                            <div className="flex flex-col overflow-hidden">
                                <span className="text-[11px] font-bold text-gray-300 truncate">{v.audio?.title}</span>
                                <span className="text-[9px] text-gray-500 truncate">{v.audio?.artist}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                .scrollbar-hide::-webkit-scrollbar { display: none; }
            `}</style>
        </div>
    );
};

export default RightSidebar;
