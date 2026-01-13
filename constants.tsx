
import React from 'react';
import type { Community, Video, ShopPost, Conversation, Notification, GalleryMedia, User, PhotoPost, Review, Comment, Message, Audio } from './types';

export const formatNumber = (num: number): string => {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    }
    return num.toString();
};


export const trendingTopics: string[] = [];
export const featuredCommunities: Community[] = [];

export const mariaKhan: User = {
  username: '@esa',
  name: 'Esa',
  avatar: 'https://res.cloudinary.com/dlklqihg6/image/upload/v1764868875/zaepeny0hb26vvpxkvzb.png',
  bio: 'Content Creator | Storyteller | Traveler. ✨ Exploring the world one frame at a time and sharing stories that inspire, captivate, and move you. Join me on this incredible journey!',
  coverPhoto: 'https://images.pexels.com/photos/371633/pexels-photo-371633.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  stats: {
    observers: 0,
    observing: 0,
    totalViews: 0,
    joined: 'Jan 2022'
  },
  observing: []
};

export const tusharEmran: User = {
    username: '@esaalli',
    name: 'Esaalli',
    isVerified: true,
    avatar: 'https://res.cloudinary.com/dlklqihg6/image/upload/v1764868875/zaepeny0hb26vvpxkvzb.png',
    bio: 'Photographer & Filmmaker. Capturing life\'s moments.',
    coverPhoto: 'https://images.pexels.com/photos/1528640/pexels-photo-1528640.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    stats: {
      observers: 500000,
      observing: 120,
      totalViews: 25000000,
      joined: 'Mar 2021'
    },
    observing: ['@esa']
};

export const mdesa: User = {
    username: '@esakhan',
    name: 'Esakhan',
    avatar: 'https://res.cloudinary.com/dlklqihg6/image/upload/v1764868875/zaepeny0hb26vvpxkvzb.png',
    bio: 'Tech enthusiast | Developer',
    coverPhoto: 'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    stats: {
      observers: 10000,
      observing: 50,
      totalViews: 1000000,
      joined: 'Jun 2023'
    },
    observing: ['@esa', '@esaalli']
};

const soponIslam: User = {
  username: '@sopon',
  name: 'Sopon Islam',
  avatar: 'https://i.pravatar.cc/150?img=60',
  bio: 'Just another user',
  coverPhoto: '',
  stats: { observers: 10, observing: 10, totalViews: 100, joined: 'Jan 2024' },
  observing: [],
};

const rakibHasan: User = {
  username: '@rakib',
  name: 'Rakib Hasan',
  avatar: 'https://i.pravatar.cc/150?img=12',
  bio: 'Here for the vibes',
  coverPhoto: '',
  stats: { observers: 20, observing: 20, totalViews: 200, joined: 'Feb 2024' },
  observing: [],
};


export const allUsers: User[] = [mariaKhan, tusharEmran, mdesa, soponIslam, rakibHasan];

export const photoPostsData: PhotoPost[] = [
    {
        id: 1,
        user: tusharEmran,
        timestamp: '1d',
        caption: 'নির্বাচনের আগে full Protection 😀🤣',
        imageUrl: 'https://i.ibb.co/68g2zP2/tushar-emran-post.jpg',
        stats: {
            likes: 1200,
            comments: 150,
            shares: 50,
            views: 5500,
        },
        reactions: {
            '❤️': 1150,
            '🤣': 45,
            '🥰': 5,
        }
    }
];

const sampleComments: Comment[] = [
  {
    id: 101,
    user: tusharEmran,
    text: "Wow, this looks amazing! Where is this place?",
    timestamp: "2h",
    likes: 15,
    isLikedByMe: true,
  },
  {
    id: 102,
    user: mdesa,
    text: "Great video! The editing is on point. 🔥",
    timestamp: "5h",
    likes: 8,
  },
];

const summerVibesAudio: Audio = {
    title: "Summer Vibes - Upbeat Chill",
    artist: "Soundwave Collective",
    coverUrl: "https://res.cloudinary.com/dlklqihg6/image/upload/v1764031351/ehxzfirmajfwnn72tu11.jpg",
};

export const initialVideosData: Video[] = [
    {
        id: 1,
        user: mariaKhan,
        videoUrl: "https://videos.pexels.com/video-files/4434246/4434246-hd.mp4",
        posterUrl: "https://images.pexels.com/videos/4434246/pexels-photo-4434246.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
        title: "Hidden Gems of Italy",
        caption: "Exploring the beautiful streets of Rome.",
        hashtags: ["#rome", "#italy", "#travel"],
        likes: 1500,
        comments: 2,
        shares: 280,
        commentData: sampleComments,
        audio: summerVibesAudio,
    },
    {
        id: 2,
        user: tusharEmran,
        videoUrl: "https://videos.pexels.com/video-files/853828/853828-hd.mp4",
        posterUrl: "https://images.pexels.com/videos/853828/free-video-853828.jpg?auto=compress&cs=tinysrgb&dpr=1&w=500",
        title: "Morning Coffee",
        caption: "The perfect start to any day.",
        hashtags: ["#coffee", "#latteart", "#morning"],
        likes: 2100,
        comments: 0,
        shares: 450,
        commentData: [],
        audio: {
            title: "Morning Brew",
            artist: "Jazzy Cafe",
            coverUrl: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=800",
        },
    },
    {
        id: 3,
        user: mariaKhan,
        videoUrl: "https://videos.pexels.com/video-files/4690323/4690323-hd.mp4",
        posterUrl: "https://images.pexels.com/videos/4690323/pexels-photo-4690323.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
        title: "City Life",
        caption: "The hustle and bustle of New York.",
        hashtags: ["#newyork", "#citylife", "#urban"],
        likes: 3200,
        comments: 0,
        shares: 600,
        commentData: [],
        audio: summerVibesAudio,
    },
    {
        id: 4,
        user: tusharEmran,
        videoUrl: "https://videos.pexels.com/video-files/854003/854003-hd.mp4",
        posterUrl: "https://images.pexels.com/videos/854003/free-video-854003.jpg?auto=compress&cs=tinysrgb&dpr=1&w=500",
        title: "Ocean Waves",
        caption: "Peaceful moments by the sea.",
        hashtags: ["#ocean", "#waves", "#nature"],
        likes: 4500,
        comments: 0,
        shares: 800,
        commentData: [],
        audio: {
            title: "Ocean's Breath",
            artist: "Nature Sounds",
            coverUrl: "https://images.pexels.com/photos/1531660/pexels-photo-1531660.jpeg?auto=compress&cs=tinysrgb&w=800",
        },
    },
];

const sampleReviews: Review[] = [
    { id: 1, user: tusharEmran, rating: 5, comment: 'Great product, highly recommend!', timestamp: 'about 1 month ago' },
    { id: 2, user: mdesa, rating: 4, comment: 'Good quality, but delivery was a bit slow.', timestamp: 'about 2 months ago' },
];

export const shopPostsData: ShopPost[] = [
    {
        id: 1,
        imageUrls: [
            'https://images.pexels.com/photos/1037992/pexels-photo-1037992.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/1037993/pexels-photo-1037993.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/1037994/pexels-photo-1037994.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/1037995/pexels-photo-1037995.jpeg?auto=compress&cs=tinysrgb&w=800',
        ],
        title: 'Minimalist Wall Art',
        price: '4999',
        seller: mariaKhan,
        description: 'A beautiful set of minimalist art prints to elevate your home decor. Perfect for living rooms, bedrooms, or offices. High-quality prints on premium paper.',
        rating: 4.5,
        views: 40,
        reviews: sampleReviews,
        category: 'Home Goods',
        condition: 'New',
        location: 'New York, NY',
        deliveryOption: 'Courier',
        deliveryCharge: 'Separate',
        size: '12x16 inch',
        color: 'Monochrome',
    },
    {
        id: 2,
        imageUrls: ['https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=800'],
        title: 'Gourmet Burger Kit',
        price: '2999',
        seller: tusharEmran,
        description: 'Everything you need to make delicious gourmet burgers at home. Includes premium beef patties, brioche buns, and special sauce.',
        category: 'Food',
        condition: 'New',
        location: 'Los Angeles, CA',
        deliveryOption: 'Hand To-Hand',
        deliveryCharge: 'Included',
        rating: 4.0,
        views: 120,
        reviews: [],
    }
];
export const galleryMediaData: GalleryMedia[] = [];

export const conversationsData: Conversation[] = [
    {
        id: 1,
        participantIds: [mariaKhan.username, soponIslam.username],
        messages: [
            { id: 1, senderId: soponIslam.username, type: 'audio', text: 'Audio message', audioData: { duration: '0:09' }, timestamp: '12:31 PM' },
            { id: 2, senderId: soponIslam.username, type: 'emoji', text: '👍', emoji: '👍', timestamp: '12:31 PM' },
            { id: 3, senderId: mariaKhan.username, type: 'emoji', text: '👍', emoji: '👍', timestamp: '12:32 PM' },
            { id: 4, senderId: mariaKhan.username, type: 'emoji', text: '👍', emoji: '👍', timestamp: '12:32 PM' },
            { id: 5, senderId: mariaKhan.username, type: 'audio', text: 'Audio message', audioData: { duration: '0:05' }, timestamp: '12:33 PM' },
            { id: 6, senderId: mariaKhan.username, type: 'emoji', text: '👍', emoji: '👍', timestamp: '12:34 PM' },
            { id: 7, senderId: soponIslam.username, type: 'text', text: 'বাই', timestamp: '12:35 PM' },
            { id: 8, senderId: mariaKhan.username, type: 'audio', text: 'Audio message', audioData: { duration: '0:07' }, timestamp: '12:36 PM' },
            { id: 9, senderId: mariaKhan.username, type: 'emoji', text: '👍', emoji: '👍', timestamp: '1:41 PM' },
            { id: 10, senderId: mariaKhan.username, type: 'emoji', text: '👍', emoji: '👍', timestamp: '1:41 PM' },
            { id: 11, senderId: mariaKhan.username, type: 'emoji', text: '👍', emoji: '👍', timestamp: '1:41 PM' },
        ],
    },
    {
        id: 2,
        participantIds: [mariaKhan.username, rakibHasan.username],
        messages: [
            { id: 1, senderId: rakibHasan.username, type: 'text', text: 'kire koi tui?', timestamp: '2:00 PM' },
        ],
    },
     {
        id: 3,
        participantIds: [mariaKhan.username, tusharEmran.username],
        messages: [
            { id: 1, senderId: tusharEmran.username, type: 'text', text: 'Hey, saw your new video. It\'s awesome!', timestamp: 'Yesterday' },
            { id: 2, senderId: mariaKhan.username, type: 'text', text: 'Thanks! Glad you liked it.', timestamp: 'Yesterday' },
        ],
    },
];

export const notificationsData: Notification[] = [];


export const ReelifyLogo = () => (
    <img 
        src="https://res.cloudinary.com/djginu4oz/image/upload/v1767888917/pngtree-abstract-rainbow-torus-shape-with-smooth-glossy-surfaces-on-transparent-background-png-image_16655340_vk7mzn.webp" 
        alt="Reelify Logo" 
        className="w-8 h-8 mr-2 object-contain"
    />
);

export const CloseIcon = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

export const CameraIcon = ({ className = "w-8 h-8 text-cyan-400" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

export const BackIcon = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
);

export const EditProfileIcon = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.536L16.732 3.732z" />
    </svg>
);

export const SettingsIcon = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066 2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

export const ShareIcon = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8m-4-6l-4-4m0 0l-4 4m4-4v12" />
    </svg>
);

export const SearchIcon = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

export const VideosIcon = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);

export const ShopIcon = ({ className = "w-5 h-5", active = false }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill={active ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
);

export const PhotosIcon = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

export const PlayIconSimple = ({ className = "w-3 h-3" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M8 5v14l11-7z" />
    </svg>
);

export const GalleryIcon = ({ className = "w-4 h-4" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <rect x="3" y="3" width="13" height="13" rx="2"></rect>
        <path d="M8 21h11a2 2 0 002-2V8"></path>
    </svg>
);

export const HomeIcon = ({ className = "w-6 h-6", active = false }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill={active ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
);

export const DiscoverIcon = ({ className = "w-6 h-6", active = false }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill={active ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.5 8.5L8.5 15.5M8.5 8.5l-2.121 2.121" />
    </svg>
);

export const ProfileIcon = ({ className = "w-6 h-6", active = false }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill={active ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);

export const InboxIcon = ({ className = "w-6 h-6", active = false }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill={active ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-4 4v-4z" />
    </svg>
);

export const NotificationIcon = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
);

export const LikeIcon = ({ className = "w-5 h-5 text-red-500" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
    </svg>
);

export const CommentIcon = ({ className = "w-5 h-5 text-cyan-400" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.157-3.471A8.962 8.962 0 012 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM4.416 11.584A6.962 6.962 0 004 10c0-2.667 2.686-5 6-5s6 2.333 6 5-2.686 5-6 5a6.962 6.962 0 01-1.584-.233L6.5 14.5l-2.084-2.916z" clipRule="evenodd" />
    </svg>
);

export const CheckmarkIcon = ({ className = "w-4 h-4 text-white" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
    </svg>
);

export const VideoIconSimple = ({ className = "w-5 h-5 text-white drop-shadow-lg" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
    </svg>
);

export const HashtagIcon = ({ className = "w-4 h-4" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
    </svg>
);

export const AtIcon = ({ className = "w-4 h-4" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
    </svg>
);

export const ContentDisclosureIcon = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
);

export const ChevronRightIcon = ({ className = "w-4 h-4" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
);

export const LockIcon = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
);

export const ChatBubbleIcon = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
);

export const DuetIcon = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 16.5A5.5 5.5 0 105.5 11 5.5 5.5 0 0011 16.5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.5 11A5.5 5.5 0 1113 5.5 5.5 5.5 0 0118.5 11z" />
    </svg>
);

export const UploadIcon = ({ className = "w-8 h-8 text-purple-400" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);

export const TemplatesIcon = ({ className = "w-8 h-8 text-pink-400" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
  </svg>
);

export const PublishIcon = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
);

export const ShopBagIcon = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
);

export const MusicNoteIcon = ({ className = "w-4 h-4" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" />
    </svg>
);

export const TextIcon = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m-4-8h8" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h1" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 8h1" />
    </svg>
);

export const StickersIcon = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21.5 7.5c-1.2-1.2-3.1-1.2-4.2 0L12 12.7 6.7 7.5c-1.2-1.2-3.1-1.2-4.2 0-1.2 1.2-1.2 3.1 0 4.2L7.8 17 2.5 22.2c-1.2 1.2-1.2 3.1 0 4.2 1.2 1.2 3.1 1.2 4.2 0L12 21.2l5.3 5.3c1.2 1.2 3.1 1.2 4.2 0 1.2-1.2 1.2-3.1 0-4.2L16.2 17l5.3-5.3c1.2-1.2 1.2-3.1 0-4.2z" />
    </svg>
);

export const FiltersIcon = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.5l-6 6h12l-6-6z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 11.5l-6 6h12l-6-6z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5l-6 6h12l-6-6z" />
    </svg>
);

export const CropIcon = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 1H1v6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 1h6v6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 23H1v-6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 23h6v-6" />
    </svg>
);

export const PrivacySettingsIcon = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c-1.657 0-3-1.343-3-3s1.343-3 3-3 3 1.343 3 3-1.343 3-3 3zm0 2c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
    </svg>
);

export const HeartIconFilled = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
    </svg>
);

export const CommentBubbleIconSimple = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v7a2 2 0 01-2 2H8.828a1 1 0 00-.707.293L4 18.586V14a2 2 0 01-2-2V5z" />
    </svg>
);

export const ShareIconSimple = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
    </svg>
);

export const EyeIcon = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.018 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
    </svg>
);

// Changed color to a vibrant golden-orange (#FF9900)
export const StarIcon: React.FC<{ className?: string; filled?: boolean }> = ({ className = "w-5 h-5", filled = true }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill={filled ? "#FF9900" : "none"} stroke={filled ? "#FF9900" : "currentColor"} strokeWidth="1.5">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);

export const GoogleIcon = ({ className = "w-5 h-5" }) => (
    <svg className={className} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
        <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z" />
        <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A8 8 0 0 1 24 36c-5.222 0-9.657-3.27-11.303-7.618l-6.571 4.819C9.656 40.063 16.318 44 24 44z" />
        <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.012 35.845 44 30.138 44 24c0-1.341-.138-2.65-.389-3.917z" />
    </svg>
);

export const FacebookIcon = ({ className = "w-5 h-5" }) => (
    <svg className={className} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path fill="#1877F2" d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.35C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.732 0 1.325-.593 1.325-1.325V1.325C24 .593 23.407 0 22.675 0z" />
    </svg>
);

export const UserIcon = ({ className = "w-5 h-5" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 14C8.13401 14 5 17.134 5 21H19C19 17.134 15.866 14 12 14Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export const QuestionIcon = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.79 4 4 0 2.21-1.79 4-4 4-.432 0-.84-.07-1.22-.195-1.523-.49-2.78-1.753-2.78-3.285z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
    </svg>
);

export const ChevronDownIcon = ({ className = "w-5 h-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
);

export const VerifiedBadgeIcon = ({ className = "w-4 h-4" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-3.928 17.202l-3.27-3.27a.75.75 0 011.06-1.061l2.74 2.739 5.86-5.86a.75.75 0 011.061 1.06l-6.39 6.391a.75.75 0 01-1.06 0z" />
    </svg>
);

export const GlobeIcon = ({ className = "w-3 h-3" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 16 16">
        <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zM4.5 5h7a6.5 6.5 0 0 1 0 6h-7a6.5 6.5 0 0 1 0-6z" />
    </svg>
);

export const MoreHorizIcon = ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="2" /><circle cx="19" cy="12" r="2" /><circle cx="5" cy="12" r="2" />
    </svg>
);

export const GiftIcon = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V6a2 2 0 00-2 2h2zm0 13l-4-4h8l-4 4zm0-13a4 4 0 014 4h-8a4 4 0 014-4z" />
    </svg>
);

export const TagPeopleIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6zM16 11a1 1 0 10-2 0v1h-1a1 1 0 100 2h1v1a1 1 0 102 0v-1h1a1 1 0 100-2h-1v-1z" />
    </svg>
);

export const FeelingActivityIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
    </svg>
);

export const GetMessagesIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
 <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
  <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM9.45 13.43l1.24-2.28 2.28-1.24-1.24 2.28-2.28 1.24zM15.5 10.5l-1.09 2-2 1.09 1.09-2 2-1.09z"/>
 </svg>
);

export const LocationPinIcon = ({ className = "w-5 h-5 text-gray-400" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
    </svg>
);

export const AddImagePlaceholderIcon = ({ className = "w-8 h-8" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
);

export const DeliveryTruckIcon = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 17l-4 4m0 0l4-4m-4 4h18" />
        <path d="M16 13l4 4m0 0l-4 4m4-4H2" />
    </svg>
);

export const HandshakeIcon = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);

export const IncludedIcon = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const TagIcon = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5a2 2 0 012 2v5a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2z" />
    </svg>
);

export const PaletteIcon = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4H7z" />
    </svg>
);

export const RulerIcon = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
    </svg>
);

export const MessageSellerIcon = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
);
