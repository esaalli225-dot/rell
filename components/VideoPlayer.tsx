
import React, { useRef, useEffect, useState } from 'react';
import { SearchIcon, BackIcon, HeartIconFilled } from '../constants';
import VideoInfo from './VideoInfo';
import VideoActions from './VideoActions';
import type { Video, User, Audio } from '../types';
import type { View } from '../App';
import ShareMenu from './ShareMenu';
import { CommentsSheet } from './CommentsSheet';

interface VideoItemProps {
  video: Video;
  isActive: boolean;
  onSelectUser: (user: User) => void;
  loggedInUser: User;
  onToggleObserve: (user: User) => void;
  onVideoReaction: (videoId: number, reaction: string | undefined) => void;
  onAddComment: (videoId: number, text: string) => void;
  onLikeComment: (videoId: number, commentId: number) => void;
  onSelectAudio: (audio: Audio) => void;
}

const PlayPauseIcon = ({ isPlaying }: { isPlaying: boolean }) => (
    <div className="w-16 h-16 bg-black/40 rounded-full flex items-center justify-center animate-pulse">
        {isPlaying ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
            </svg>
        ) : (
             <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
            </svg>
        )}
    </div>
);

const VideoItem: React.FC<VideoItemProps> = ({ video, isActive, onSelectUser, loggedInUser, onToggleObserve, onVideoReaction, onAddComment, onLikeComment, onSelectAudio }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlayPauseIcon, setShowPlayPauseIcon] = useState(false);
  const [showLikeAnimation, setShowLikeAnimation] = useState(false);
  const [isShareMenuOpen, setIsShareMenuOpen] = useState(false);
  const [isCommentsSheetOpen, setIsCommentsSheetOpen] = useState(false);
  const iconTimer = useRef<number | null>(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement || !video.videoUrl) return;

    if (isActive) {
      videoElement.play().catch(error => {
        console.warn("Autoplay prevented:", error);
      });
    } else {
      videoElement.pause();
      videoElement.currentTime = 0;
    }
  }, [isActive, video.videoUrl]);
  
  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;
    
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    
    videoElement.addEventListener('play', handlePlay);
    videoElement.addEventListener('pause', handlePause);
    
    return () => {
      videoElement.removeEventListener('play', handlePlay);
      videoElement.removeEventListener('pause', handlePause);
    };
  }, []);
  
  const togglePlayPause = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (videoEl.paused) {
      videoEl.play();
    } else {
      videoEl.pause();
    }

    setShowPlayPauseIcon(true);
    if (iconTimer.current) {
      clearTimeout(iconTimer.current);
    }
    iconTimer.current = window.setTimeout(() => {
      setShowPlayPauseIcon(false);
    }, 1000);
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (video.myReaction !== '❤️') {
      onVideoReaction(video.id, '❤️');
    }
    setShowLikeAnimation(true);
    setTimeout(() => {
        setShowLikeAnimation(false);
    }, 800);
  };

  return (
    <div className="relative w-full h-full bg-black flex items-center justify-center overflow-hidden">
      
      {/* Desktop Background Blur */}
      <div className="hidden lg:block absolute inset-0 z-0">
          <img src={video.posterUrl} className="w-full h-full object-cover blur-[120px] opacity-40" alt="bg blur" />
      </div>

      <div className="relative flex flex-row items-end lg:items-center justify-center lg:gap-8 z-10 w-full h-full">
        
        {/* Main Video Box */}
        <div 
            className="relative h-full w-full lg:h-[92vh] lg:aspect-[9/16] bg-black shadow-[0_0_50px_rgba(0,0,0,0.5)] flex items-center justify-center cursor-pointer group lg:rounded-2xl overflow-hidden"
            onClick={togglePlayPause} 
            onDoubleClick={handleDoubleClick}
        >
            {video.videoUrl ? (
                <video
                    key={video.videoUrl}
                    ref={videoRef}
                    className="w-full h-full object-contain"
                    src={video.videoUrl}
                    poster={video.posterUrl}
                    loop
                    playsInline
                />
            ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gray-900 text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-2 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    <p className="text-xs uppercase font-black tracking-widest text-center px-4">Video not available</p>
                </div>
            )}
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none"></div>

            {showPlayPauseIcon && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                    <PlayPauseIcon isPlaying={!videoRef.current?.paused} />
                </div>
            )}
            
            {showLikeAnimation && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                    <HeartIconFilled className="w-24 h-24 text-red-500 animate-like" />
                </div>
            )}

            {/* Info Area - Positioned tightly for mobile (pb-2) */}
            <div className="absolute bottom-0 left-0 p-4 pb-2 lg:pb-8 max-w-[85%] z-20 pointer-events-none">
                <VideoInfo video={video} onSelectUser={onSelectUser} />
            </div>
        </div>

        {/* Action Buttons - Outside on PC, Inside on Mobile */}
        <div className="absolute lg:relative right-2 lg:right-0 bottom-4 lg:bottom-0 z-30 flex flex-col items-center">
            <VideoActions 
                video={video} 
                onSelectUser={onSelectUser} 
                loggedInUser={loggedInUser} 
                onToggleObserve={onToggleObserve} 
                onVideoReaction={onVideoReaction}
                onOpenShareMenu={() => setIsShareMenuOpen(true)}
                onOpenCommentsMenu={() => setIsCommentsSheetOpen(true)}
                onSelectAudio={onSelectAudio}
            />
        </div>
      </div>

      <ShareMenu isOpen={isShareMenuOpen} onClose={() => setIsShareMenuOpen(false)} />
      <CommentsSheet 
        isOpen={isCommentsSheetOpen} 
        onClose={() => setIsCommentsSheetOpen(false)}
        comments={video.commentData || []}
        totalComments={video.comments}
        onAddComment={(text) => onAddComment(video.id, text)}
        onLikeComment={(commentId) => onLikeComment(video.id, commentId)}
        loggedInUser={loggedInUser}
      />
    </div>
  );
};

interface VideoPlayerProps {
  videos: Video[];
  onSelectUser: (user: User) => void;
  onNavigate: (view: View) => void;
  currentView: View;
  startIndex?: number;
  onBack?: () => void;
  loggedInUser: User;
  onToggleObserve: (user: User) => void;
  onVideoReaction: (videoId: number, reaction: string | undefined) => void;
  onAddComment: (videoId: number, text: string) => void;
  onLikeComment: (videoId: number, commentId: number) => void;
  onSelectAudio: (audio: Audio) => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ videos, onSelectUser, onNavigate, currentView, startIndex, onBack, loggedInUser, onToggleObserve, onVideoReaction, onAddComment, onLikeComment, onSelectAudio }) => {
    const [currentVideo, setCurrentVideo] = useState(startIndex || 0);
    const containerRef = useRef<HTMLDivElement>(null);

    const scrollToVideo = (index: number) => {
        if (index < 0 || index >= videos.length) return;
        if (containerRef.current) {
            const target = containerRef.current.children[index] as HTMLElement;
            target.scrollIntoView({ behavior: 'smooth' });
        }
    };

    useEffect(() => {
        if (startIndex !== undefined && containerRef.current) {
            scrollToVideo(startIndex);
        }
    }, [startIndex]);

    useEffect(() => {
        const options = { root: null, threshold: 0.5 };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const index = entry.target.getAttribute('data-index');
                    if (index) setCurrentVideo(parseInt(index, 10));
                }
            });
        }, options);

        const currentContainer = containerRef.current;
        if (currentContainer) {
            const videoElements = currentContainer.querySelectorAll('.video-container');
            videoElements.forEach(video => observer.observe(video));
        }
        return () => {
            if (currentContainer) {
                const videoElements = currentContainer.querySelectorAll('.video-container');
                videoElements.forEach(video => observer.unobserve(video));
            }
        };
    }, [videos]);

    return (
        <div className="w-full h-full relative group bg-black overflow-hidden">
            {/* Header - Visible only on mobile */}
            <header className="lg:hidden absolute top-0 left-0 right-0 z-40 p-4 pt-8 flex items-center justify-between pointer-events-none">
                <div className="flex-1 pointer-events-auto">
                    {onBack ? (
                        <button onClick={onBack} className="p-2 text-white active:scale-90 transition-transform">
                            <BackIcon className="w-7 h-7 drop-shadow-lg" />
                        </button>
                    ) : (
                        <button 
                            onClick={() => onNavigate('search')}
                            className="p-2 text-white active:scale-90 transition-transform"
                        >
                            <SearchIcon className="w-7 h-7 drop-shadow-lg" />
                        </button>
                    )}
                </div>

                <div className="flex items-center gap-4 pointer-events-auto">
                    <button 
                        onClick={() => onNavigate('observing')}
                        className={`text-[15px] font-black drop-shadow-xl transition-all ${currentView === 'observing' ? 'text-white' : 'text-white/60'}`}
                    >
                        Observing
                        {currentView === 'observing' && <div className="mx-auto mt-0.5 w-6 h-0.5 bg-white rounded-full"></div>}
                    </button>
                    <button 
                        onClick={() => onNavigate('feed')}
                        className={`text-[15px] font-black drop-shadow-xl transition-all ${currentView === 'feed' || currentView === 'userFeed' ? 'text-white' : 'text-white/60'}`}
                    >
                        For You
                        {(currentView === 'feed' || currentView === 'userFeed') && <div className="mx-auto mt-0.5 w-6 h-0.5 bg-white rounded-full"></div>}
                    </button>
                </div>

                <div className="flex-1"></div>
            </header>

            <div ref={containerRef} className="w-full h-full overflow-y-auto snap-y snap-mandatory scrollbar-hide">
                {videos.map((video, index) => (
                    <div 
                        key={`${video.id}-${index}`}
                        data-index={index}
                        className="video-container w-full h-full snap-start relative flex items-center justify-center"
                    >
                        <VideoItem 
                          video={video} 
                          isActive={index === currentVideo} 
                          onSelectUser={onSelectUser}
                          loggedInUser={loggedInUser}
                          onToggleObserve={onToggleObserve}
                          onVideoReaction={onVideoReaction}
                          onAddComment={onAddComment}
                          onLikeComment={onLikeComment}
                          onSelectAudio={onSelectAudio}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default VideoPlayer;
