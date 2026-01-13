
import React, { useState } from 'react';
import type { Video, User } from '../types';

interface VideoInfoProps {
  video: Video;
  onSelectUser: (user: User) => void;
}

const VideoInfo: React.FC<VideoInfoProps> = ({ video, onSelectUser }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const maxLength = 80;
  const isLongCaption = video.caption.length > maxLength;
  
  const displayCaption = isExpanded || !isLongCaption 
    ? video.caption 
    : video.caption.substring(0, maxLength) + '...';

  return (
    <div className="text-white space-y-1.5 max-w-full pointer-events-auto">
      {/* User Name */}
      <button 
        onClick={() => onSelectUser(video.user)} 
        className="font-black text-[16px] lg:text-[19px] text-left hover:underline drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
      >
        {video.user.username}
      </button>
      
      {/* Caption & Hashtags */}
      <div className="text-[14px] lg:text-[16px] leading-[1.4] drop-shadow-[0_2px_8px_rgba(0,0,0,1)]">
        <p className="inline">
          {displayCaption}
        </p>
        
        {isLongCaption && (
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="ml-1.5 font-bold text-white/90 hover:text-white transition-colors bg-white/10 px-1.5 rounded"
          >
            {isExpanded ? 'See less' : 'See more'}
          </button>
        )}

        <div className="mt-1.5 flex flex-wrap gap-x-2">
          {video.hashtags.map((tag, i) => (
            <span key={i} className="font-bold text-white cursor-pointer hover:text-cyan-400 transition-colors">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VideoInfo;
