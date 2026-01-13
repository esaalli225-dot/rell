
import React, { useState, useMemo } from 'react';
import { BackIcon, SearchIcon, CloseIcon, HashtagIcon, UserIcon, trendingTopics, allUsers } from '../constants';
import type { User, Video } from '../types';

interface SearchPageProps {
  onBack: () => void;
  onSelectUser?: (user: User) => void;
  onSelectHashtag: (hashtag: string) => void;
  allVideos: Video[];
  recentSearches?: string[];
  onRemoveRecentSearch?: (term: string) => void;
  onClearRecentSearches?: ( ) => void;
}

const SearchPage: React.FC<SearchPageProps> = ({ 
    onBack, 
    onSelectUser, 
    onSelectHashtag, 
    allVideos,
    recentSearches = [],
    onRemoveRecentSearch,
    onClearRecentSearches
}) => {
  const [query, setQuery] = useState('');

  const existingHashtags = useMemo(() => {
    const tags = new Set<string>();
    trendingTopics.forEach(t => tags.add(t));
    allVideos.forEach(video => {
        video.hashtags.forEach(tag => tags.add(tag));
    });
    return Array.from(tags);
  }, [allVideos]);

  const filteredUsers = allUsers.filter(user => 
    user.name.toLowerCase().includes(query.toLowerCase()) || 
    user.username.toLowerCase().includes(query.toLowerCase())
  );

  const filteredHashtags = existingHashtags.filter(tag => 
    tag.toLowerCase().includes(query.toLowerCase())
  );

  const handleRecentClick = (term: string) => {
    // Check if it's a hashtag
    if (term.startsWith('#')) {
        onSelectHashtag(term);
    } else {
        // Find user
        const user = allUsers.find(u => u.username.toLowerCase() === term.toLowerCase());
        if (user) {
            onSelectUser?.(user);
        } else {
            setQuery(term);
        }
    }
  };

  return (
    <div className="w-full h-full bg-[#0D0F13] text-white flex flex-col">
      <header className="p-3 flex items-center gap-3 border-b border-white/10 sticky top-0 bg-[#0D0F13] z-10">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-white/10 transition-colors">
          <BackIcon className="w-6 h-6" />
        </button>
        <div className="flex-grow relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <SearchIcon className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search users, hashtags..."
            autoFocus
            className="w-full bg-[#1A1B20] text-white rounded-full py-2.5 pl-10 pr-10 text-sm focus:outline-none focus:ring-1 focus:ring-cyan-500 placeholder-gray-500"
          />
          {query && (
            <button 
              onClick={() => setQuery('')} 
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          )}
        </div>
        <button className="text-cyan-400 font-semibold text-sm px-2">
            Search
        </button>
      </header>

      <div className="flex-grow overflow-y-auto p-4">
        {/* Recent Searches */}
        {!query && recentSearches.length > 0 && (
            <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider">Recent Searches</h3>
                    <button 
                        onClick={onClearRecentSearches}
                        className="text-xs text-cyan-400 font-semibold hover:underline"
                    >
                        Clear All
                    </button>
                </div>
                <div className="space-y-1">
                    {recentSearches.map((term, index) => (
                        <div key={index} className="flex items-center justify-between group p-2 hover:bg-white/5 rounded-lg transition-colors">
                            <button 
                                onClick={() => handleRecentClick(term)}
                                className="flex items-center gap-3 flex-grow text-left"
                            >
                                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <span className="text-sm font-medium text-gray-300 group-hover:text-white">{term}</span>
                            </button>
                            <button 
                                onClick={() => onRemoveRecentSearch?.(term)}
                                className="p-1 text-gray-500 hover:text-white transition-colors"
                            >
                                <CloseIcon className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {/* Results for Users */}
        {query.length > 0 && (
            <div className="mb-6">
                <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-3">Accounts</h3>
                {filteredUsers.length > 0 ? (
                    <div className="space-y-4">
                        {filteredUsers.map(user => (
                            <div key={user.username} className="flex items-center gap-3 cursor-pointer p-2 hover:bg-white/5 rounded-lg transition-colors" onClick={() => onSelectUser && onSelectUser(user)}>
                                <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full object-cover border border-gray-700" />
                                <div>
                                    <h4 className="font-bold text-sm">{user.name}</h4>
                                    <p className="text-xs text-gray-500">{user.username} • {user.stats.observers} observers</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-xs text-gray-500 italic p-2">No users found</p>
                )}
            </div>
        )}

        {/* Results for Hashtags */}
        <div>
          <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-3">
            {query ? 'Hashtags' : 'Trending Hashtags'}
          </h3>
          <ul className="space-y-1">
            {filteredHashtags.map((tag, index) => (
              <li 
                key={index} 
                className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 cursor-pointer group transition-colors"
                onClick={() => onSelectHashtag(tag)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#1A1B20] flex items-center justify-center text-gray-400 group-hover:text-cyan-400 group-hover:bg-cyan-400/10 transition-colors border border-gray-800">
                    <HashtagIcon className="w-5 h-5" />
                  </div>
                  <span className="text-base font-medium text-gray-200 group-hover:text-white">{tag}</span>
                </div>
                <div className="bg-[#1A1B20] px-2 py-1 rounded text-xs text-gray-500 group-hover:text-cyan-400">
                    View
                </div>
              </li>
            ))}
             {query && filteredHashtags.length === 0 && filteredUsers.length === 0 && (
                <li className="text-center py-10 text-gray-500">
                    <p>No results found for "{query}"</p>
                </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
