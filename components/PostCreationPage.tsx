
import React, { useState, useEffect, useRef } from 'react';
import { 
    BackIcon, 
    HashtagIcon, 
    AtIcon, 
    ChevronRightIcon, 
    LockIcon,
    ChatBubbleIcon,
    DuetIcon,
    PublishIcon,
    LocationPinIcon,
    GlobeIcon,
    CloseIcon,
    ShopBagIcon
} from '../constants';

interface PostCreationPageProps {
    onBack: () => void;
    onPublish: (videoData: { 
        title: string; 
        description: string; 
        videoUrl: string; 
        hashtags: string[];
        privacy: string;
        allowComments: boolean;
        allowDuet: boolean;
        location: string;
        adSettings: {
            link: string;
            placement: 'top' | 'bottom';
            timing: 'start' | 'end';
            duration: number;
        };
        monetizationLink: string;
    }) => void;
    videoUrl: string;
}

const ToggleSwitch: React.FC<{ checked: boolean; onChange: () => void }> = ({ checked, onChange }) => (
    <button 
        type="button"
        onClick={onChange}
        className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors duration-200 ${checked ? 'bg-green-500' : 'bg-gray-600'}`}
    >
        <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
    </button>
);

const SettingRow: React.FC<{ icon: React.ReactNode; label: string; rightContent?: React.ReactNode; onClick?: () => void; subtitle?: string }> = ({ icon, label, rightContent, onClick, subtitle }) => (
    <div 
        onClick={onClick}
        className={`flex items-center justify-between p-4 border-b border-gray-100 active:bg-gray-50 transition-colors ${onClick ? 'cursor-pointer' : ''}`}
    >
        <div className="flex items-center gap-3">
            <div className="text-gray-600">{icon}</div>
            <div className="flex flex-col">
                <span className="font-semibold text-[15px]">{label}</span>
                {subtitle && <span className="text-[11px] text-gray-400">{subtitle}</span>}
            </div>
        </div>
        <div>{rightContent}</div>
    </div>
);

const AdSystemModal: React.FC<{
    isOpen: boolean;
    onClose: () => void;
    adLink: string;
    setAdLink: (val: string) => void;
    placement: 'top' | 'bottom';
    setPlacement: (val: 'top' | 'bottom') => void;
    timing: 'start' | 'end';
    setTiming: (val: 'start' | 'end') => void;
    duration: number;
    setDuration: (val: number) => void;
    monetizationLink: string;
    setMonetizationLink: (val: string) => void;
}> = ({ 
    isOpen, onClose, adLink, setAdLink, placement, setPlacement, 
    timing, setTiming, duration, setDuration, monetizationLink, setMonetizationLink 
}) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
            <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl animate-scale-up max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-black text-gray-800">অ্যাড সিস্টেম কনফিগারেশন</h2>
                    <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
                        <CloseIcon className="w-6 h-6 text-gray-400" />
                    </button>
                </div>

                <div className="space-y-6">
                    {/* Ad Link */}
                    <div>
                        <label className="font-bold text-sm text-gray-700 block mb-2">অ্যাড ইউনিট লিঙ্ক</label>
                        <input 
                            type="text" 
                            placeholder="অ্যাডের URL এখানে দিন..."
                            value={adLink}
                            onChange={(e) => setAdLink(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>

                    {/* Placement & Timing */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="font-bold text-sm text-gray-700 block mb-2">প্রদর্শন স্থান</label>
                            <div className="flex bg-gray-100 p-1 rounded-xl">
                                <button 
                                    onClick={() => setPlacement('top')}
                                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${placement === 'top' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'}`}
                                >ওপরে</button>
                                <button 
                                    onClick={() => setPlacement('bottom')}
                                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${placement === 'bottom' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'}`}
                                >নিচে</button>
                            </div>
                        </div>
                        <div>
                            <label className="font-bold text-sm text-gray-700 block mb-2">প্রদর্শন সময়</label>
                            <div className="flex bg-gray-100 p-1 rounded-xl">
                                <button 
                                    onClick={() => setTiming('start')}
                                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${timing === 'start' ? 'bg-white shadow-sm text-green-600' : 'text-gray-500'}`}
                                >শুরুতে</button>
                                <button 
                                    onClick={() => setTiming('end')}
                                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${timing === 'end' ? 'bg-white shadow-sm text-green-600' : 'text-gray-500'}`}
                                >শেষে</button>
                            </div>
                        </div>
                    </div>

                    {/* Duration */}
                    <div>
                        <label className="font-bold text-sm text-gray-700 block mb-2">কতক্ষণ দেখাবে (সেকেন্ড)</label>
                        <div className="flex items-center gap-3">
                            <input 
                                type="range" min="3" max="30" step="1"
                                value={duration}
                                onChange={(e) => setDuration(parseInt(e.target.value))}
                                className="flex-grow accent-blue-600"
                            />
                            <span className="font-black text-blue-600 w-8 text-center">{duration}s</span>
                        </div>
                    </div>

                    <div className="h-px bg-gray-100 w-full"></div>

                    {/* Monetization Link */}
                    <div>
                        <label className="font-bold text-sm text-gray-700 block mb-2">মনিটাইজেশন লিঙ্ক</label>
                        <input 
                            type="text" 
                            placeholder="মনিটাইজেশন URL বা ID..."
                            value={monetizationLink}
                            onChange={(e) => setMonetizationLink(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                        <p className="text-[10px] text-gray-400 mt-2 italic">* এই লিঙ্কটি অ্যাড নেটওয়ার্কে সাবমিট করলে ভিডিও থেকে আয় চালু হবে।</p>
                    </div>
                </div>

                <button 
                    onClick={onClose}
                    className="w-full mt-8 bg-black text-white font-bold py-4 rounded-2xl hover:bg-gray-800 active:scale-95 transition-all shadow-lg"
                >
                    সেটিংস সেভ করুন
                </button>
            </div>
        </div>
    );
};

const SelectionModal: React.FC<{ 
    isOpen: boolean; 
    onClose: () => void; 
    title: string; 
    options: string[]; 
    selected: string; 
    onSelect: (val: string) => void 
}> = ({ isOpen, onClose, title, options, selected, onSelect }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-end animate-fade-in" onClick={onClose}>
            <div className="w-full bg-white rounded-t-2xl p-4 animate-slide-up" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-4 border-b pb-2">
                    <h2 className="text-lg font-bold">{title}</h2>
                    <button onClick={onClose}><CloseIcon className="w-6 h-6 text-gray-400" /></button>
                </div>
                <div className="space-y-1">
                    {options.map(opt => (
                        <button 
                            key={opt}
                            onClick={() => { onSelect(opt); onClose(); }}
                            className={`w-full text-left p-4 rounded-xl flex justify-between items-center ${selected === opt ? 'bg-green-50 text-green-600' : 'hover:bg-gray-50'}`}
                        >
                            <span className="font-semibold">{opt}</span>
                            {selected === opt && <div className="w-3 h-3 bg-green-500 rounded-full" />}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

const PostCreationPage: React.FC<PostCreationPageProps> = ({ onBack, onPublish, videoUrl }) => {
    const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [location, setLocation] = useState('Select Location');
    const [privacy, setPrivacy] = useState('Public');
    const [allowComments, setAllowComments] = useState(true);
    const [allowDuet, setAllowDuet] = useState(true);
    const [isHQ, setIsHQ] = useState(true);
    
    // Detailed Ad States
    const [adLink, setAdLink] = useState('');
    const [placement, setPlacement] = useState<'top' | 'bottom'>('top');
    const [timing, setTiming] = useState<'start' | 'end'>('start');
    const [duration, setDuration] = useState(5);
    const [monetizationLink, setMonetizationLink] = useState('');

    const [isLocModalOpen, setIsLocModalOpen] = useState(false);
    const [isPrivModalOpen, setIsPrivModalOpen] = useState(false);
    const [isAdModalOpen, setIsAdModalOpen] = useState(false);

    const textAreaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (!videoUrl) return;
        const videoElement = document.createElement('video');
        videoElement.src = videoUrl;
        videoElement.crossOrigin = "anonymous";
        videoElement.muted = true;
        videoElement.preload = 'auto';

        const generateThumbnail = () => {
            const canvas = document.createElement('canvas');
            canvas.width = videoElement.videoWidth;
            canvas.height = videoElement.videoHeight;
            const ctx = canvas.getContext('2d');
            if (ctx) {
                ctx.drawImage(videoElement, 0, 0, canvas.width, canvas.height);
                setThumbnailUrl(canvas.toDataURL('image/jpeg'));
            }
        };
        videoElement.addEventListener('loadeddata', () => { videoElement.currentTime = 0.5; });
        videoElement.addEventListener('seeked', generateThumbnail);
        return () => {
            videoElement.removeEventListener('seeked', generateThumbnail);
        }
    }, [videoUrl]);

    const handlePublish = () => {
        if (!videoUrl) return;
        if (!title.trim()) { alert('ভিডিও টাইটেল দিন'); return; }

        const extractedHashtags = description.match(/#\w+/g) || [];

        onPublish({
            title,
            description,
            videoUrl,
            hashtags: extractedHashtags,
            privacy,
            allowComments,
            allowDuet,
            location: location === 'Select Location' ? '' : location,
            adSettings: {
                link: adLink,
                placement,
                timing,
                duration
            },
            monetizationLink
        });
    };

    const addSymbol = (symbol: string) => {
        setDescription(prev => prev + symbol);
        textAreaRef.current?.focus();
    };

    return (
        <div className="w-full h-full bg-white text-black flex flex-col relative">
            {/* Header */}
            <header className="p-4 flex items-center justify-between shrink-0 border-b sticky top-0 bg-white z-10">
                <div className="flex items-center">
                    <button onClick={onBack} className="mr-4">
                        <BackIcon className="w-6 h-6 text-black" />
                    </button>
                    <h1 className="text-lg font-bold">ভিডিও পাবলিশ সেটিংস</h1>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-grow overflow-y-auto">
                <div className="p-4 flex gap-4 border-b">
                    <div className="flex-grow space-y-3">
                        <input 
                            type="text"
                            placeholder="ভিডিও টাইটেল..."
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full font-bold text-lg focus:outline-none placeholder:text-gray-300"
                        />
                        <textarea
                            ref={textAreaRef}
                            placeholder="ভিডিও সম্পর্কে বিস্তারিত লিখুন..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full h-20 bg-transparent resize-none focus:outline-none text-[15px] placeholder:text-gray-400"
                        />
                        <div className="flex gap-2">
                            <button onClick={() => addSymbol(' #')} className="bg-gray-100 px-3 py-1.5 rounded-lg text-sm font-bold hover:bg-gray-200 transition-colors"># Hashtag</button>
                            <button onClick={() => addSymbol(' @')} className="bg-gray-100 px-3 py-1.5 rounded-lg text-sm font-bold hover:bg-gray-200 transition-colors">@ Mention</button>
                        </div>
                    </div>
                    <div className="w-24 h-32 bg-gray-100 rounded-xl overflow-hidden shrink-0 relative border">
                       {thumbnailUrl && <img src={thumbnailUrl} alt="Preview" className="w-full h-full object-cover" />}
                       <span className="absolute bottom-1 right-1 text-[8px] bg-black/60 text-white px-1.5 py-0.5 rounded-md">Preview</span>
                    </div>
                </div>

                <div className="mt-2 bg-white">
                    <SettingRow 
                        icon={<LocationPinIcon className="w-5 h-5 text-gray-500" />} 
                        label="লোকেশন" 
                        rightContent={<div className="flex items-center gap-1 text-gray-400 text-sm">{location}<ChevronRightIcon /></div>}
                        onClick={() => setIsLocModalOpen(true)}
                    />
                    
                    <SettingRow 
                        icon={<GlobeIcon className="w-5 h-5 text-gray-500" />} 
                        label="প্রাইভেসি মুড" 
                        rightContent={<div className="flex items-center gap-1 text-gray-400 text-sm font-bold text-black">{privacy}<ChevronRightIcon /></div>}
                        onClick={() => setIsPrivModalOpen(true)}
                    />

                    {/* Advanced Ad System Entry */}
                    <div className="mt-4 border-t border-b border-gray-100 bg-blue-50/20">
                         <SettingRow 
                            icon={<ShopBagIcon className="w-5 h-5 text-blue-600" />} 
                            label="ডিজিটাল অ্যাড সিস্টেম" 
                            subtitle="স্থান, সময় এবং মনিটাইজেশন কনফিগার করুন"
                            rightContent={<div className="flex items-center gap-1"><ChevronRightIcon className="text-blue-400" /></div>}
                            onClick={() => setIsAdModalOpen(true)}
                        />
                    </div>

                    <div className="px-4 py-3 bg-gray-50 text-[11px] font-bold text-gray-400 uppercase tracking-widest mt-2">অন্যান্য সেটিংস</div>

                    <SettingRow label="কমেন্ট করার অনুমতি দিন" rightContent={<ToggleSwitch checked={allowComments} onChange={() => setAllowComments(!allowComments)} />} icon={<ChatBubbleIcon className="text-gray-500" />} />
                    <SettingRow label="ডুয়েট চালু রাখুন" rightContent={<ToggleSwitch checked={allowDuet} onChange={() => setAllowDuet(!allowDuet)} />} icon={<DuetIcon className="text-gray-500" />} />
                </div>
            </main>
            
            <footer className="p-4 flex items-center gap-3 border-t bg-white sticky bottom-0">
                <button className="flex-1 bg-gray-100 font-bold py-4 rounded-2xl active:scale-95 transition-all">Drafts</button>
                <button 
                    onClick={handlePublish} 
                    className="flex-[2] bg-[#fe2c55] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all"
                >
                    <PublishIcon className="w-5 h-5" /> এখনই পোস্ট করুন
                </button>
            </footer>

            <SelectionModal 
                isOpen={isLocModalOpen} onClose={() => setIsLocModalOpen(false)} 
                title="লোকেশন সেট করুন" options={['Dhaka', 'Chittagong', 'Sylhet', 'London', 'Dubai', 'Paris']}
                selected={location} onSelect={setLocation}
            />

            <SelectionModal 
                isOpen={isPrivModalOpen} onClose={() => setIsPrivModalOpen(false)} 
                title="ভিডিও প্রাইভেসি" options={['Public', 'Friends', 'Private']}
                selected={privacy} onSelect={setPrivacy}
            />

            <AdSystemModal 
                isOpen={isAdModalOpen}
                onClose={() => setIsAdModalOpen(false)}
                adLink={adLink} setAdLink={setAdLink}
                placement={placement} setPlacement={setPlacement}
                timing={timing} setTiming={setTiming}
                duration={duration} setDuration={setDuration}
                monetizationLink={monetizationLink} setMonetizationLink={setMonetizationLink}
            />

            <style>{`
                @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
                @keyframes slide-up { from { transform: translateY(100%); } to { transform: translateY(0); } }
                @keyframes scale-up { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
                .animate-fade-in { animation: fade-in 0.3s ease-out; }
                .animate-slide-up { animation: slide-up 0.3s ease-out; }
                .animate-scale-up { animation: scale-up 0.2s ease-out; }
            `}</style>
        </div>
    );
};

export default PostCreationPage;
