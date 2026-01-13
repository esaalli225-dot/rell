
import React from 'react';
import type { Video } from '../types';
import { BackIcon, PlayIconSimple, HashtagIcon, formatNumber } from '../constants';

interface HashtagPageProps {
  hashtag: string;
  videos: Video[];
  onBack: () => void;
  onPlayVideo: (videoId: number) => void;
}

const HashtagPage: React.FC<HashtagPageProps> = ({ hashtag, videos, onBack, onPlayVideo }) => {
  // Filter videos that contain the specific hashtag (case-insensitive)
  const filteredVideos = videos.filter(video => 
    video.hashtags.some(tag => tag.toLowerCase() === hashtag.toLowerCase())
  );

  return (
    <div className="w-full h-full bg-[#0D0F13] text-white flex flex-col">
      {/* Header */}
      <header className="p-4 flex items-center gap-4 sticky top-0 bg-[#0D0F13]/90 backdrop-blur-md z-20 border-b border-white/10">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-white/10 transition-colors">
          <BackIcon className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-lg font-bold flex items-center gap-1">
            {hashtag}
          </h1>
          <p className="text-xs text-gray-400">{formatNumber(filteredVideos.length)} videos</p>
        </div>
      </header>

      {/* Content */}
      <div className="flex-grow overflow-y-auto p-1">
        {filteredVideos.length > 0 ? (
          <div className="grid grid-cols-3 gap-1">
            {filteredVideos.map((video) => (
              <button 
                key={video.id} 
                onClick={() => onPlayVideo(video.id)} 
                className="relative aspect-[3/4] bg-gray-900 cursor-pointer overflow-hidden group"
              >
                <img src={video.posterUrl} alt={video.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
                
                {/* Views/Likes count overlay */}
                <div className="absolute bottom-1 left-1 flex items-center gap-1 text-white text-xs font-bold [text-shadow:_0_1px_2px_rgb(0_0_0_/_60%)]">
                  <PlayIconSimple className="w-3 h-3" />
                  <span>{formatNumber(video.likes)}</span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
            <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-4">
               <HashtagIcon className="w-8 h-8 text-gray-600" />
            </div>
            <p className="font-semibold">No videos found for this hashtag.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HashtagPage;
