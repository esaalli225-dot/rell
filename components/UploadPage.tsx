
import React, { useState, useCallback } from 'react';
import { BackIcon, UploadIcon } from '../constants';
import type { ShopPost } from '../types';
import ShopPostCreationPage from './ShopPostCreationPage';

interface UploadPageProps {
  onVideoSelected: (videoUrl: string) => void;
  onPhotoSelected: (photoUrl: string) => void;
  onPublishShopPost: (postData: Omit<ShopPost, 'id' | 'seller' | 'rating' | 'reviews' | 'views'>) => void;
  onClose: () => void;
  initialTab?: 'video' | 'photo' | 'shop';
}

const TabButton: React.FC<{label: string, active: boolean, onClick: () => void}> = ({ label, active, onClick }) => (
    <button 
        onClick={onClick}
        className={`px-6 py-2.5 text-sm font-bold rounded-full transition-all ${active ? 'bg-white text-black shadow-lg' : 'text-gray-400 hover:bg-white/10'}`}
    >
        {label}
    </button>
);

const UploadArea: React.FC<{onFileSelected: (url: string) => void, fileType: 'video' | 'photo'}> = ({ onFileSelected, fileType }) => {
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const acceptType = fileType === 'video' ? 'video/*' : 'image/*';

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const url = URL.createObjectURL(file);
            onFileSelected(url);
        }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file && file.type.startsWith(fileType === 'video' ? 'video/' : 'image/')) {
            const url = URL.createObjectURL(file);
            onFileSelected(url);
        }
    };
    
    const triggerFileInput = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="w-full max-w-2xl mx-auto px-4">
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept={acceptType}
                onChange={handleFileChange}
            />
            <div 
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={triggerFileInput}
                className={`w-full aspect-[4/3] lg:aspect-video border-2 border-dashed rounded-3xl flex flex-col items-center justify-center text-center cursor-pointer transition-all group ${
                    isDragging 
                    ? 'border-cyan-400 bg-cyan-400/5' 
                    : 'border-gray-700 bg-[#1A1B20] hover:border-purple-500 hover:bg-purple-500/5'
                }`}
            >
                <div className={`p-6 rounded-full mb-6 transition-transform group-hover:scale-110 ${isDragging ? 'bg-cyan-400/20' : 'bg-gray-800'}`}>
                    <UploadIcon className={`w-12 h-12 ${isDragging ? 'text-cyan-400' : 'text-gray-400 group-hover:text-purple-400'}`} />
                </div>
                <h2 className="text-2xl lg:text-3xl font-black text-white mb-2">
                    {isDragging ? 'Drop it here!' : `Select ${fileType} to upload`}
                </h2>
                <p className="text-gray-400 text-sm lg:text-base max-w-xs mx-auto">
                    Or drag and drop a file directly from your computer. 
                    MP4 or WebM suggested.
                </p>
                <button className="mt-8 bg-white text-black font-bold px-8 py-3 rounded-xl hover:bg-gray-200 transition-colors shadow-xl">
                    Select File
                </button>

                <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 text-gray-500 text-[10px] uppercase font-bold tracking-widest">
                    <div className="flex flex-col gap-1"><span>Size</span><span className="text-gray-300">Up to 2GB</span></div>
                    <div className="flex flex-col gap-1"><span>Duration</span><span className="text-gray-300">Up to 10 min</span></div>
                    <div className="flex flex-col gap-1"><span>Ratio</span><span className="text-gray-300">9:16 / 16:9</span></div>
                    <div className="flex flex-col gap-1"><span>Format</span><span className="text-gray-300">MP4, JPG, PNG</span></div>
                </div>
            </div>
        </div>
    );
};


const UploadPage: React.FC<UploadPageProps> = ({ onVideoSelected, onPhotoSelected, onPublishShopPost, onClose, initialTab = 'video' }) => {
  const [activeTab, setActiveTab] = useState<'video' | 'photo' | 'shop'>(initialTab);

  const headerTitle = activeTab === 'shop' ? 'List a New Product' : 'Upload Content';

  const renderContent = () => {
    switch(activeTab) {
      case 'video':
        return <div className="flex-grow flex flex-col items-center justify-center py-10"><UploadArea onFileSelected={onVideoSelected} fileType="video" /></div>;
      case 'photo':
        return <div className="flex-grow flex flex-col items-center justify-center py-10"><UploadArea onFileSelected={onPhotoSelected} fileType="photo" /></div>;
      case 'shop':
        return <div className="flex-grow py-6"><ShopPostCreationPage onPublish={onPublishShopPost} /></div>;
      default:
        return null;
    }
  }

  return (
    <div className="w-full h-full bg-[#0D0F13] text-white flex flex-col overflow-hidden">
        {/* PC Header */}
        <header className="p-6 flex items-center justify-between shrink-0 border-b border-white/5 bg-[#0D0F13] z-10">
            <div className="flex items-center gap-4">
                <button onClick={onClose} className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                    <BackIcon className="text-white w-5 h-5" />
                </button>
                <div>
                    <h1 className="text-xl font-black">{headerTitle}</h1>
                    <p className="text-xs text-gray-500">Post to your profile</p>
                </div>
            </div>
            
            <div className="hidden lg:flex items-center bg-[#1A1B20] p-1 rounded-full border border-white/5">
                <TabButton label="Video" active={activeTab === 'video'} onClick={() => setActiveTab('video')} />
                <TabButton label="Photo" active={activeTab === 'photo'} onClick={() => setActiveTab('photo')} />
                <TabButton label="Shop" active={activeTab === 'shop'} onClick={() => setActiveTab('shop')} />
            </div>

            <div className="w-12 h-12 hidden lg:block"></div>
        </header>

        {/* Mobile Tab Bar */}
        <div className="lg:hidden p-4 flex items-center justify-center gap-2 border-b border-white/5 shrink-0">
            <TabButton label="Video" active={activeTab === 'video'} onClick={() => setActiveTab('video')} />
            <TabButton label="Photo" active={activeTab === 'photo'} onClick={() => setActiveTab('photo')} />
            <TabButton label="Shop" active={activeTab === 'shop'} onClick={() => setActiveTab('shop')} />
        </div>
      
        <main className="flex-grow overflow-y-auto bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-900/10 via-transparent to-transparent">
            {renderContent()}
        </main>
    </div>
  );
};

export default UploadPage;
