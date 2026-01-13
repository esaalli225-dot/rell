
import React, { useState, useEffect } from 'react';
import VideoPlayer from './components/VideoPlayer';
import BottomNav from './components/BottomNav';
import ProfilePage from './components/ProfilePage';
import LeftSidebar from './components/LeftSidebar';
import RightSidebar from './components/RightSidebar';
import InboxPage from './components/InboxPage';
import ShopPage from './components/ShopPage';
import EditProfilePage from './components/EditProfilePage';
import PostCreationPage from './components/PostCreationPage';
import PhotoFeedPage from './components/PhotoFeedPage';
import VideoEditorPage from './components/VideoEditorPage';
import PhotoPostPage from './components/PhotoPostPage';
import ShopDetailPage from './components/ShopDetailPage';
import AuthPage from './components/AuthPage';
import UploadModal from './components/UploadModal';
import UploadPage from './components/UploadPage';
import CreatePhotoPostPage from './components/CreatePhotoPostPage';
import ChatScreen from './components/ChatScreen';
import MusicPage from './components/MusicPage';
import SearchPage from './components/SearchPage';
import HashtagPage from './components/HashtagPage';
import SettingsPage from './components/SettingsPage';
import ManageAccountPage from './components/ManageAccountPage';
import PrivacyPage from './components/PrivacyPage';
import NotificationsPage from './components/NotificationsPage';
import ContentPreferencesPage from './components/ContentPreferencesPage';
import AppLanguagePage from './components/AppLanguagePage';
import DisplayAccessibilityPage from './components/DisplayAccessibilityPage';
import ReportProblemPage from './components/ReportProblemPage';
import type { User, Video, GalleryMedia, ShopPost, PhotoPost, Comment, Conversation, Message, Audio, Review } from './types';
import { initialVideosData, mariaKhan, tusharEmran, mdesa, allUsers as initialAllUsers, photoPostsData as initialPhotoPosts, shopPostsData as initialShopPosts, conversationsData as initialConversations } from './constants';

export type View = 'feed' | 'foryou' | 'profile' | 'inbox' | 'editProfile' | 'postCreation' | 'photos' | 'observing' | 'userFeed' | 'videoEditor' | 'photoPost' | 'shopDetail' | 'upload' | 'createPhotoPost' | 'chat' | 'musicPage' | 'search' | 'hashtag' | 'settings' | 'manageAccount' | 'privacy' | 'notifications' | 'contentPreferences' | 'appLanguage' | 'display' | 'reportProblem';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    try {
      return localStorage.getItem('reelify-isLoggedIn') === 'true';
    } catch (error) {
      console.error("Failed to read login status from localStorage", error);
      return false;
    }
  });

  const [currentView, setCurrentView] = useState<View>('feed');
  const [viewedUser, setViewedUser] = useState<User | null>(null);
  const [selectedHashtag, setSelectedHashtag] = useState<string | null>(null);
  
  const [loggedInUser, setLoggedInUser] = useState<User>(() => {
    try {
      const savedUser = localStorage.getItem('reelify-loggedInUser');
      return savedUser ? JSON.parse(savedUser) : mariaKhan;
    } catch (error) {
      console.error("Failed to parse loggedInUser from localStorage", error);
      return mariaKhan;
    }
  });
  
  const [allUsers, setAllUsers] = useState<User[]>(() => {
    try {
        const savedUsers = localStorage.getItem('reelify-allUsers');
        return savedUsers ? JSON.parse(savedUsers) : initialAllUsers;
    } catch (error) {
        console.error("Failed to parse allUsers from localStorage", error);
        return initialAllUsers;
    }
  });

  const [allVideos, setAllVideos] = useState<Video[]>(() => {
    try {
      const savedVideos = localStorage.getItem('reelify-allVideos');
      return savedVideos ? JSON.parse(savedVideos) : initialVideosData;
    } catch (error) {
      console.error("Failed to parse allVideos from localStorage", error);
      return initialVideosData;
    }
  });
  
  const [allPhotoPosts, setAllPhotoPosts] = useState<PhotoPost[]>(() => {
    try {
      const savedPhotos = localStorage.getItem('reelify-allPhotoPosts');
      return savedPhotos ? JSON.parse(savedPhotos) : initialPhotoPosts;
    } catch (error) {
      console.error("Failed to parse allPhotoPosts from localStorage", error);
      return initialPhotoPosts;
    }
  });
  
  const [allShopPosts, setAllShopPosts] = useState<ShopPost[]>(() => {
    try {
      const savedShopPosts = localStorage.getItem('reelify-allShopPosts');
      return savedShopPosts ? JSON.parse(savedShopPosts) : initialShopPosts;
    } catch (error) {
      console.error("Failed to parse allShopPosts from localStorage", error);
      return initialShopPosts;
    }
  });
  
  const [allConversations, setAllConversations] = useState<Conversation[]>(() => {
    try {
        const saved = localStorage.getItem('reelify-allConversations');
        return saved ? JSON.parse(saved) : initialConversations;
    } catch (error) {
        return initialConversations;
    }
  });

  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
        const saved = localStorage.getItem('reelify-recentSearches');
        return saved ? JSON.parse(saved) : [];
    } catch (error) {
        return [];
    }
  });

  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [userFeedVideos, setUserFeedVideos] = useState<Video[]>([]);
  const [userFeedStartIndex, setUserFeedStartIndex] = useState(0);
  const [videoToEditUrl, setVideoToEditUrl] = useState<string | null>(null);
  const [videoToPostUrl, setVideoToPostUrl] = useState<string | null>(null);
  const [photoToPostUrl, setPhotoToPostUrl] = useState<string | null>(null);
  const [initialUploadTab, setInitialUploadTab] = useState<'video' | 'photo' | 'shop'>('video');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryMedia | null>(null);
  const [selectedShopPost, setSelectedShopPost] = useState<ShopPost | null>(null);
  const [selectedAudio, setSelectedAudio] = useState<Audio | null>(null);
  const [userFeedSourceView, setUserFeedSourceView] = useState<View>('profile');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const switchableAccounts = [mariaKhan, tusharEmran, mdesa];

  useEffect(() => {
    try {
      localStorage.setItem('reelify-isLoggedIn', String(isLoggedIn));
      localStorage.setItem('reelify-loggedInUser', JSON.stringify(loggedInUser));
      const persistentVideos = allVideos.map(v => 
          v.videoUrl.startsWith('blob:') ? { ...v, videoUrl: '', posterUrl: '' } : v
      ).filter(v => v.videoUrl !== '');
      localStorage.setItem('reelify-allVideos', JSON.stringify(persistentVideos));
      localStorage.setItem('reelify-allUsers', JSON.stringify(allUsers));
      localStorage.setItem('reelify-allPhotoPosts', JSON.stringify(allPhotoPosts));
      localStorage.setItem('reelify-allShopPosts', JSON.stringify(allShopPosts));
      localStorage.setItem('reelify-allConversations', JSON.stringify(allConversations));
      localStorage.setItem('reelify-recentSearches', JSON.stringify(recentSearches));
    } catch (error) {
      console.error("Failed to save state to localStorage", error);
    }
  }, [isLoggedIn, loggedInUser, allVideos, allUsers, allPhotoPosts, allShopPosts, allConversations, recentSearches]);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView('feed');
    localStorage.removeItem('reelify-isLoggedIn');
  };

  const handleLoginSuccess = (user: User) => {
    setLoggedInUser(user);
    setIsLoggedIn(true);
  };
  
  const handleToggleObserve = (userToToggle: User) => {
    const isObserving = loggedInUser.observing.includes(userToToggle.username);

    const updatedLoggedInUser = {
      ...loggedInUser,
      observing: isObserving
        ? loggedInUser.observing.filter(username => username !== userToToggle.username)
        : [...loggedInUser.observing, userToToggle.username],
      stats: {
          ...loggedInUser.stats,
          observing: loggedInUser.stats.observing + (isObserving ? -1 : 1)
      }
    };

    const updatedAllUsers = allUsers.map(u => {
      if (u.username === loggedInUser.username) {
        return updatedLoggedInUser;
      }
      if (u.username === userToToggle.username) {
        return {
          ...u,
          stats: {
            ...u.stats,
            observers: u.stats.observers + (isObserving ? -1 : 1),
          },
        };
      }
      return u;
    });

    setLoggedInUser(updatedLoggedInUser);
    setAllUsers(updatedAllUsers);

    if (viewedUser?.username === userToToggle.username) {
        setViewedUser(updatedAllUsers.find(u => u.username === userToToggle.username) || null);
    }
     if (viewedUser?.username === loggedInUser.username) {
        setViewedUser(updatedLoggedInUser);
    }
  };

  const handleSelectUser = (user: User) => {
    const freshUserData = allUsers.find(u => u.username === user.username) || user;
    if (freshUserData.username === loggedInUser.username) {
        setViewedUser(loggedInUser);
    } else {
        setViewedUser(freshUserData);
    }
    setCurrentView('profile');
  };

  const handleSelectHashtag = (hashtag: string) => {
    setSelectedHashtag(hashtag);
    setCurrentView('hashtag');
  };

  const handleNavigate = (view: View) => {
    if (view === 'profile') {
      setViewedUser(loggedInUser);
    }
    if (view === 'inbox') {
        setSelectedConversation(null);
    }
    setCurrentView(view);
  };
  
  const handleBackFromProfile = () => {
    setCurrentView('feed');
    setViewedUser(null);
  };

  const handleSaveProfile = (updatedUser: User) => {
    const oldUsername = loggedInUser.username;
    setLoggedInUser(updatedUser);
    if (viewedUser?.username === oldUsername) {
      setViewedUser(updatedUser);
    }
    setAllUsers(prevUsers => prevUsers.map(u => u.username === oldUsername ? updatedUser : u));
    setAllVideos(prevVideos => prevVideos.map(video => (video.user.username === oldUsername ? { ...video, user: updatedUser } : video)));
    setAllPhotoPosts(prevPosts => prevPosts.map(post => (post.user.username === oldUsername ? { ...post, user: updatedUser } : post)));
    setAllShopPosts(prevPosts => prevPosts.map(post => (post.seller.username === oldUsername ? { ...post, seller: updatedUser } : post)));
    setCurrentView('profile');
  };

  const handleUploadClick = () => setIsUploadModalOpen(true);
  const handleGoToUploadPage = () => { setIsUploadModalOpen(false); setCurrentView('upload'); };
  const handleGoToCreateShopPost = () => { setInitialUploadTab('shop'); setCurrentView('upload'); };
  const handleUploadClose = () => { setInitialUploadTab('video'); setCurrentView('feed'); };
  const handleVideoSelectedForUpload = (videoUrl: string) => { setVideoToEditUrl(videoUrl); setCurrentView('videoEditor'); };
  const handlePhotoSelectedForUpload = (photoUrl: string) => { setPhotoToPostUrl(photoUrl); setCurrentView('createPhotoPost'); };
  const handleEditorNext = (videoUrl: string) => { setVideoToPostUrl(videoUrl); setCurrentView('postCreation'); };

  const handlePublishVideo = (videoData: any) => {
    const newVideo: Video & { adSettings?: any, monetizationLink?: string } = {
      id: Date.now(),
      user: loggedInUser,
      title: videoData.title,
      caption: videoData.description,
      videoUrl: videoData.videoUrl,
      posterUrl: videoData.videoUrl, 
      hashtags: videoData.hashtags,
      likes: 0,
      comments: 0,
      shares: 0,
      audio: {
        title: "Original Sound",
        artist: loggedInUser.name,
        coverUrl: loggedInUser.avatar,
      },
      musicCoverUrl: loggedInUser.avatar,
      adSettings: videoData.adSettings,
      monetizationLink: videoData.monetizationLink
    };
    setAllVideos(prevVideos => [newVideo, ...prevVideos]);
    setCurrentView('feed');
  };

  const handlePublishPhoto = (caption: string) => {
    if (!photoToPostUrl) return;
    const newPhotoPost: PhotoPost = { id: Date.now(), user: loggedInUser, timestamp: 'Just now', caption: caption, imageUrl: photoToPostUrl, stats: { likes: 0, comments: 0, shares: 0, views: 0 }, myReaction: undefined, reactions: {} };
    setAllPhotoPosts(prev => [newPhotoPost, ...prev]);
    setPhotoToPostUrl(null);
    setCurrentView('photos');
  };
  
  const handlePublishShopPost = (postData: Omit<ShopPost, 'id' | 'seller' | 'rating' | 'reviews' | 'views'>) => {
    const newShopPost: ShopPost = { id: Date.now(), ...postData, seller: loggedInUser, rating: undefined, reviews: [], views: 0 };
    setAllShopPosts(prev => [newShopPost, ...prev]);
    setCurrentView('foryou');
  };

  const handleAddReview = (postId: number, review: { rating: number, comment: string }) => {
    setAllShopPosts(prev => prev.map(post => {
      if (post.id !== postId) return post;
      const newReview: Review = {
        id: Date.now(),
        user: loggedInUser,
        rating: review.rating,
        comment: review.comment,
        timestamp: 'Just now'
      };
      const updatedReviews = [...(post.reviews || []), newReview];
      const avgRating = updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length;
      return { ...post, reviews: updatedReviews, rating: avgRating };
    }));
  };
  
  const handlePhotoReaction = (postId: number, reaction: string) => {
    setAllPhotoPosts(prevPosts => prevPosts.map(post => {
        if (post.id !== postId) return post;
        
        const updatedStats = { ...(post.stats || { likes: 0, comments: 0, shares: 0, views: 0 }) };
        const updatedReactions = { ...(post.reactions || {}) };
        const currentReaction = post.myReaction;
        let updatedMyReaction = currentReaction;

        if (currentReaction === reaction) {
          updatedMyReaction = undefined;
          if (updatedStats.likes > 0) updatedStats.likes = updatedStats.likes - 1;
          
          if ((updatedReactions[currentReaction] || 0) > 1) {
              updatedReactions[currentReaction] = (updatedReactions[currentReaction] || 0) - 1;
          } else {
              delete updatedReactions[currentReaction];
          }
        } else {
          if (currentReaction) {
            if ((updatedReactions[currentReaction] || 0) > 1) {
                updatedReactions[currentReaction] = (updatedReactions[currentReaction] || 0) - 1;
            } else {
                delete updatedReactions[currentReaction];
            }
          } else {
            updatedStats.likes = updatedStats.likes + 1;
          }
          
          updatedMyReaction = reaction;
          updatedReactions[reaction] = (updatedReactions[reaction] || 0) + 1;
        }

        return { 
            ...post, 
            stats: updatedStats, 
            reactions: updatedReactions, 
            myReaction: updatedMyReaction 
        };
      })
    );
  };
  
  const handleVideoReaction = (videoId: number, reaction: string | undefined) => {
    setAllVideos(prevVideos => prevVideos.map(video => {
        if (video.id !== videoId) return video;
        
        const updatedVideo = { ...video, reactions: { ...(video.reactions || {}) } };
        const reactions = updatedVideo.reactions!;
        const currentReaction = updatedVideo.myReaction;

        if (reaction && currentReaction === reaction) {
          updatedVideo.myReaction = undefined;
          if (updatedVideo.likes > 0) updatedVideo.likes = updatedVideo.likes - 1;
          
          if ((reactions[currentReaction] || 0) > 1) {
              reactions[currentReaction] = (reactions[currentReaction] || 0) - 1;
          } else {
              delete reactions[currentReaction];
          }
        } else {
            if (currentReaction) {
                if ((reactions[currentReaction] || 0) > 1) {
                    reactions[currentReaction] = (reactions[currentReaction] || 0) - 1;
                } else {
                    delete reactions[currentReaction];
                }
            } else if (reaction) {
                updatedVideo.likes = updatedVideo.likes + 1;
            }

            if (reaction) {
                updatedVideo.myReaction = reaction;
                reactions[reaction] = (reactions[reaction] || 0) + 1;
            } else {
                if (currentReaction && updatedVideo.likes > 0) updatedVideo.likes = updatedVideo.likes - 1;
                updatedVideo.myReaction = undefined;
            }
        }
        return updatedVideo;
      })
    );
  };

  const handleAddComment = (videoId: number, text: string) => {
    setAllVideos(prevVideos => prevVideos.map(video => {
        if (video.id !== videoId) return video;
        const newComment: Comment = { id: Date.now(), user: loggedInUser, text, timestamp: 'Just now', likes: 0, isLikedByMe: false, replies: [] };
        return { ...video, commentData: [...(video.commentData || []), newComment], comments: video.comments + 1 };
      })
    );
  };

  const handleLikeComment = (videoId: number, commentId: number) => {
    setAllVideos(prevVideos => prevVideos.map(video => {
        if (video.id !== videoId) return video;
        const updatedCommentData = (video.commentData || []).map(comment => {
            if (comment.id !== commentId) return comment;
            const isLiked = !comment.isLikedByMe;
            return { ...comment, isLikedByMe: isLiked, likes: isLiked ? comment.likes + 1 : comment.likes - 1 };
        });
        return { ...video, commentData: updatedCommentData };
      })
    );
  };

  const handlePlayFromProfile = (user: User, videoId: number) => {
    const userVideos = allVideos.filter(v => v.user.username === user.username);
    const startIndex = userVideos.findIndex(v => v.id === videoId);
    if (startIndex !== -1) {
        setUserFeedVideos(userVideos); setUserFeedStartIndex(startIndex);
        setViewedUser(user);
        setUserFeedSourceView('profile');
        setCurrentView('userFeed');
    }
  };

  const handlePlayFromHashtag = (videoId: number) => {
    if (!selectedHashtag) return;
    const hashtagVideos = allVideos.filter(video => 
        video.hashtags.some(tag => tag.toLowerCase() === selectedHashtag.toLowerCase())
    );
    const startIndex = hashtagVideos.findIndex(v => v.id === videoId);
    if (startIndex !== -1) {
        setUserFeedVideos(hashtagVideos);
        setUserFeedStartIndex(startIndex);
        setUserFeedSourceView('hashtag');
        setCurrentView('userFeed');
    }
  };
  
  const handleSelectPhoto = (photo: GalleryMedia) => { setSelectedPhoto(photo); setCurrentView('photoPost'); };
  const handleSelectShopPost = (post: ShopPost) => { setSelectedShopPost(post); setCurrentView('shopDetail'); };

  const handleSwitchAccount = (account: User) => {
    const freshAccountData = allUsers.find(u => u.username === account.username) || account;
    setLoggedInUser(freshAccountData);
    if (viewedUser?.username === loggedInUser.username || (viewedUser && switchableAccounts.some(acc => acc.username === viewedUser.username))) {
      setViewedUser(freshAccountData);
    }
  };

  const handleBackFromUserFeed = () => setCurrentView(userFeedSourceView);
  
  const handleSelectConversation = (conversation: Conversation) => {
    setSelectedConversation(conversation);
    setCurrentView('chat');
  };

  const handleSendMessage = (conversationId: number, message: Omit<Message, 'id' | 'senderId'>) => {
    const newMessage: Message = { 
        ...message, 
        id: Date.now(),
        senderId: loggedInUser.username
    };

    setAllConversations(prev => prev.map(convo => {
        if (convo.id !== conversationId) return convo;
        return { ...convo, messages: [...convo.messages, newMessage] };
    }));
  };

  const handleMessageSeller = (seller: User, post: ShopPost) => {
    let existingConversation = allConversations.find(c => 
      c.participantIds.includes(loggedInUser.username) && 
      c.participantIds.includes(seller.username)
    );

    const productMessageText = `Hi, I'm interested in your product: ${post.title}`;
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (!existingConversation) {
      const newConversation: Conversation = {
        id: Date.now(),
        participantIds: [loggedInUser.username, seller.username],
        messages: [{
          id: Date.now() + 1,
          senderId: loggedInUser.username,
          text: productMessageText,
          timestamp: timestamp,
          type: 'text'
        }]
      };
      setAllConversations(prev => [...prev, newConversation]);
      setSelectedConversation(newConversation);
    } else {
      handleSendMessage(existingConversation.id, {
        text: productMessageText,
        timestamp: timestamp,
        type: 'text'
      });
      setSelectedConversation(existingConversation);
    }
    setCurrentView('chat');
  };

  const handleStartConversation = (user: User) => {
    let existingConversation = allConversations.find(c => 
      c.participantIds.includes(loggedInUser.username) && 
      c.participantIds.includes(user.username)
    );

    if (!existingConversation) {
      const newConversation: Conversation = {
        id: Date.now(),
        participantIds: [loggedInUser.username, user.username],
        messages: []
      };
      setAllConversations(prev => [...prev, newConversation]);
      setSelectedConversation(newConversation);
    } else {
      setSelectedConversation(existingConversation);
    }
    setCurrentView('chat');
  };

  const handlePlayVideosFromMusicPage = (videos: Video[], startIndex: number) => {
    setUserFeedVideos(videos);
    setUserFeedStartIndex(startIndex);
    setUserFeedSourceView('musicPage');
    setCurrentView('userFeed');
  };

  const handleUseSound = (audio: Audio) => {
    setInitialUploadTab('video');
    setCurrentView('upload');
  };

  const handleSelectAudio = (audio: Audio) => {
    setSelectedAudio(audio);
    setCurrentView('musicPage');
  };

  const handleBackFromMusicPage = () => {
    setSelectedAudio(null);
    setCurrentView('feed');
  };

  const handleJumpToVideoFromSidebar = (index: number) => {
      setUserFeedVideos(allVideos);
      setUserFeedStartIndex(index);
      setUserFeedSourceView(currentView);
      setCurrentView('userFeed');
  };


  if (!isLoggedIn) return <AuthPage onLoginSuccess={handleLoginSuccess} />;

  const observingVideos = allVideos.filter(video => loggedInUser.observing.includes(video.user.username));

  let pageContent;
  switch (currentView) {
    case 'feed':
      pageContent = <VideoPlayer videos={allVideos} onSelectUser={handleSelectUser} onNavigate={handleNavigate} currentView={currentView} loggedInUser={loggedInUser} onToggleObserve={handleToggleObserve} onVideoReaction={handleVideoReaction} onAddComment={handleAddComment} onLikeComment={handleLikeComment} onSelectAudio={handleSelectAudio} />;
      break;
    case 'observing':
      pageContent = <VideoPlayer videos={observingVideos} onSelectUser={handleSelectUser} onNavigate={handleNavigate} currentView={currentView} loggedInUser={loggedInUser} onToggleObserve={handleToggleObserve} onVideoReaction={handleVideoReaction} onAddComment={handleAddComment} onLikeComment={handleLikeComment} onSelectAudio={handleSelectAudio} />;
      break;
    case 'userFeed':
        pageContent = <VideoPlayer videos={userFeedVideos} onSelectUser={handleSelectUser} onNavigate={handleNavigate} currentView={currentView} startIndex={userFeedStartIndex} onBack={handleBackFromUserFeed} loggedInUser={loggedInUser} onToggleObserve={handleToggleObserve} onVideoReaction={handleVideoReaction} onAddComment={handleAddComment} onLikeComment={handleLikeComment} onSelectAudio={handleSelectAudio} />;
        break;
    case 'photos':
      pageContent = <PhotoFeedPage posts={allPhotoPosts} onReactionSelect={handlePhotoReaction} />;
      break;
    case 'foryou':
      pageContent = <ShopPage posts={allShopPosts} onSelectPost={handleSelectShopPost} onGoToCreatePost={handleGoToCreateShopPost} />;
      break;
    case 'shopDetail':
      pageContent = selectedShopPost ? <ShopDetailPage post={selectedShopPost} onBack={() => setCurrentView('foryou')} loggedInUser={loggedInUser} onToggleObserve={handleToggleObserve} onMessageSeller={handleMessageSeller} onAddReview={handleAddReview} /> : null;
      if (!selectedShopPost) setCurrentView('foryou');
      break;
    case 'profile':
      pageContent = viewedUser ? <ProfilePage user={viewedUser} allVideos={allVideos} allPhotoPosts={allPhotoPosts} onBack={handleBackFromProfile} showBackButton={viewedUser.username !== loggedInUser.username} onEdit={() => setCurrentView('editProfile')} onPlayVideo={(videoId) => handlePlayFromProfile(viewedUser, videoId)} loggedInUser={loggedInUser} switchableAccounts={viewedUser.username === loggedInUser.username ? switchableAccounts : []} onSwitchAccount={handleSwitchAccount} onToggleObserve={handleToggleObserve} onStartConversation={handleStartConversation} onNavigateSettings={() => setCurrentView('settings')} /> : null;
      break;
    case 'inbox':
      pageContent = <InboxPage conversations={allConversations} onSelectConversation={handleSelectConversation} loggedInUser={loggedInUser} allUsers={allUsers} />;
      break;
    case 'chat':
      pageContent = selectedConversation ? <ChatScreen conversation={selectedConversation} loggedInUser={loggedInUser} onSendMessage={handleSendMessage} onBack={() => setCurrentView('inbox')} onSelectUser={handleSelectUser} allUsers={allUsers} /> : null;
      if (!selectedConversation) setCurrentView('inbox');
      break;
    case 'editProfile':
      pageContent = <EditProfilePage user={loggedInUser} onSave={handleSaveProfile} onCancel={() => { setViewedUser(loggedInUser); setCurrentView('profile'); }} />;
      break;
    case 'upload':
       pageContent = <UploadPage initialTab={initialUploadTab} onVideoSelected={handleVideoSelectedForUpload} onPhotoSelected={handlePhotoSelectedForUpload} onPublishShopPost={handlePublishShopPost} onClose={handleUploadClose} />;
       break;
    case 'videoEditor':
      pageContent = <VideoEditorPage videoUrl={videoToEditUrl} onNext={handleEditorNext} onBack={() => setCurrentView('upload')} />;
      break;
    case 'postCreation':
       pageContent = videoToPostUrl ? <PostCreationPage videoUrl={videoToPostUrl} onBack={() => setCurrentView('videoEditor')} onPublish={handlePublishVideo} /> : null;
       if (!videoToPostUrl) setCurrentView('feed');
      break;
    case 'createPhotoPost':
        pageContent = photoToPostUrl ? <CreatePhotoPostPage imageUrl={photoToPostUrl} user={loggedInUser} onBack={() => setCurrentView('upload')} onPublish={handlePublishPhoto} /> : null;
        if (!photoToPostUrl) setCurrentView('upload');
        break;
    case 'musicPage':
        pageContent = selectedAudio ? <MusicPage audio={selectedAudio} allVideos={allVideos} onBack={handleBackFromMusicPage} onPlayVideos={handlePlayVideosFromMusicPage} onUseSound={handleUseSound} /> : null;
        if (!selectedAudio) setCurrentView('feed');
        break;
    case 'search':
        pageContent = <SearchPage onBack={() => setCurrentView('feed')} onSelectUser={handleSelectUser} onSelectHashtag={handleSelectHashtag} allVideos={allVideos} />;
        break;
    case 'hashtag':
        pageContent = selectedHashtag ? <HashtagPage hashtag={selectedHashtag} videos={allVideos} onBack={() => setCurrentView('search')} onPlayVideo={handlePlayFromHashtag} /> : null;
        if (!selectedHashtag) setCurrentView('search');
        break;
    case 'settings':
        pageContent = <SettingsPage 
            onBack={() => setCurrentView('profile')} 
            onLogout={handleLogout} 
            onNavigateManageAccount={() => setCurrentView('manageAccount')}
            onNavigatePrivacy={() => setCurrentView('privacy')}
            onNavigateNotifications={() => setCurrentView('notifications')}
            onNavigateContentPreferences={() => setCurrentView('contentPreferences')}
            onNavigateLanguage={() => setCurrentView('appLanguage')}
            onNavigateDisplay={() => setCurrentView('display')}
            onNavigateReportProblem={() => setCurrentView('reportProblem')}
        />;
        break;
    case 'manageAccount':
        pageContent = <ManageAccountPage user={loggedInUser} onBack={() => setCurrentView('settings')} />;
        break;
    case 'privacy':
        pageContent = <PrivacyPage onBack={() => setCurrentView('settings')} />;
        break;
    case 'notifications':
        pageContent = <NotificationsPage onBack={() => setCurrentView('settings')} />;
        break;
    case 'contentPreferences':
        pageContent = <ContentPreferencesPage onBack={() => setCurrentView('settings')} />;
        break;
    case 'appLanguage':
        pageContent = <AppLanguagePage onBack={() => setCurrentView('settings')} />;
        break;
    case 'display':
        pageContent = <DisplayAccessibilityPage onBack={() => setCurrentView('settings')} />;
        break;
    case 'reportProblem':
        pageContent = <ReportProblemPage onBack={() => setCurrentView('settings')} />;
        break;
    default:
      pageContent = <VideoPlayer videos={allVideos} onSelectUser={handleSelectUser} onNavigate={handleNavigate} currentView='feed' loggedInUser={loggedInUser} onToggleObserve={handleToggleObserve} onVideoReaction={handleVideoReaction} onAddComment={handleAddComment} onLikeComment={handleLikeComment} onSelectAudio={handleSelectAudio} />;
  }

  const isFullWidthView = ['feed', 'observing', 'userFeed', 'profile', 'editProfile', 'settings', 'manageAccount', 'privacy', 'notifications', 'contentPreferences', 'appLanguage', 'display', 'reportProblem', 'inbox', 'chat', 'photos'].includes(currentView);

  return (
    <div className="w-screen h-screen bg-[#0D0F13] text-white font-sans">
        <div className="w-full h-full flex lg:gap-0">
            <nav className="hidden lg:block w-[260px] shrink-0 border-r border-white/5 bg-[#0D0F13] z-50">
                <LeftSidebar onNavigate={handleNavigate} currentView={currentView} />
            </nav>
            <div className="flex-grow flex flex-col h-full overflow-hidden relative">
                <main className="flex-grow h-full overflow-hidden relative bg-black">
                    {pageContent}
                </main>
                <div className="lg:hidden">
                     <BottomNav currentView={currentView} onNavigate={handleNavigate} onUploadClick={handleUploadClick} />
                </div>
                {isUploadModalOpen && (
                    <UploadModal isOpen={isUploadModalOpen} onClose={() => setIsUploadModalOpen(false)} user={loggedInUser} onGoToUploadPage={handleGoToUploadPage} />
                )}
            </div>
            {!isFullWidthView && (
                <aside className="hidden xl:block w-[350px] shrink-0 border-l border-white/5 bg-[#0D0F13] z-50">
                    <RightSidebar 
                        allVideos={allVideos}
                        onVideoSelect={handleJumpToVideoFromSidebar}
                    />
                </aside>
            )}
        </div>
    </div>
  );
};

export default App;
