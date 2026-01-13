
import React, { useState } from 'react';

const PrivacyPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [isPrivate, setIsPrivate] = useState(false);

    return (
        <div className="w-full h-full bg-white text-black flex flex-col overflow-y-auto">
            <header className="px-[15px] py-[20px] flex items-center shrink-0 border-b border-[#f1f1f2] bg-white sticky top-0 z-20">
                <button onClick={onBack} className="w-[40px] flex items-center justify-start text-[20px]">
                    <i className="fas fa-arrow-left"></i>
                </button>
                <h1 className="flex-grow text-center text-[17px] font-bold pr-[40px]">Privacy</h1>
            </header>

            <main>
                <div className="px-[15px] pt-[18px] pb-[8px] text-[12px] font-semibold text-[#73757f] uppercase tracking-[1px] bg-[#f8f8f8]">
                    Discoverability
                </div>
                
                <div className="flex items-center justify-between px-[15px] py-[14px] bg-white">
                    <span className="text-[15px] font-bold text-[#161823]">Private account</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" checked={isPrivate} onChange={() => setIsPrivate(!isPrivate)} className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#25d366]"></div>
                    </label>
                </div>
                <div className="px-[15px] pb-[15px] text-[13px] text-[#888] bg-white">
                    With a private account, only users you approve can follow you and watch your videos. Your existing followers won't be affected.
                </div>

                <div className="w-full flex items-center justify-between px-[15px] py-[14px] bg-white border-b border-[#f1f1f2]">
                    <span className="text-[15px] font-normal text-[#161823]">Suggest your account to others</span>
                    <i className="fas fa-chevron-right text-[12px] text-[#ccc]"></i>
                </div>
                <div className="w-full flex items-center justify-between px-[15px] py-[14px] bg-white border-b border-[#f1f1f2]">
                    <span className="text-[15px] font-normal text-[#161823]">Sync contacts and Facebook friends</span>
                    <i className="fas fa-chevron-right text-[12px] text-[#ccc]"></i>
                </div>

                <div className="px-[15px] pt-[18px] pb-[8px] text-[12px] font-semibold text-[#73757f] uppercase tracking-[1px] bg-[#f8f8f8]">
                    Interactions
                </div>

                <div className="w-full flex items-center justify-between px-[15px] py-[14px] bg-white border-b border-[#f1f1f2]">
                    <div className="flex items-center gap-[15px]">
                        <i className="far fa-comment-dots text-[19px] text-[#444] w-[22px] text-center"></i>
                        <span className="text-[15px] font-normal text-[#161823]">Comments</span>
                    </div>
                    <i className="fas fa-chevron-right text-[12px] text-[#ccc]"></i>
                </div>

                <div className="w-full flex items-center justify-between px-[15px] py-[14px] bg-white border-b border-[#f1f1f2]">
                    <div className="flex items-center gap-[15px]">
                        <i className="fas fa-at text-[19px] text-[#444] w-[22px] text-center"></i>
                        <span className="text-[15px] font-normal text-[#161823]">Mentions</span>
                    </div>
                    <i className="fas fa-chevron-right text-[12px] text-[#ccc]"></i>
                </div>

                <div className="w-full flex items-center justify-between px-[15px] py-[14px] bg-white border-b border-[#f1f1f2]">
                    <div className="flex items-center gap-[15px]">
                        <i className="far fa-paper-plane text-[19px] text-[#444] w-[22px] text-center"></i>
                        <span className="text-[15px] font-normal text-[#161823]">Direct messages</span>
                    </div>
                    <i className="fas fa-chevron-right text-[12px] text-[#ccc]"></i>
                </div>

                <div className="w-full flex items-center justify-between px-[15px] py-[14px] bg-white border-b border-[#f1f1f2]">
                    <div className="flex items-center gap-[15px]">
                        <i className="fas fa-download text-[19px] text-[#444] w-[22px] text-center"></i>
                        <span className="text-[15px] font-normal text-[#161823]">Downloads</span>
                    </div>
                    <div className="flex items-center gap-[8px] text-[14px] text-[#73757f]">
                        On <i className="fas fa-chevron-right text-[12px] text-[#ccc]"></i>
                    </div>
                </div>

                <div className="w-full flex items-center justify-between px-[15px] py-[14px] bg-white border-b border-[#f1f1f2]">
                    <div className="flex items-center gap-[15px]">
                        <i className="far fa-user text-[19px] text-[#444] w-[22px] text-center"></i>
                        <span className="text-[15px] font-normal text-[#161823]">Following list</span>
                    </div>
                    <div className="flex items-center gap-[8px] text-[14px] text-[#73757f]">
                        Only you <i className="fas fa-chevron-right text-[12px] text-[#ccc]"></i>
                    </div>
                </div>

                <div className="w-full flex items-center justify-between px-[15px] py-[14px] bg-white border-b border-[#f1f1f2]">
                    <div className="flex items-center gap-[15px]">
                        <i className="far fa-heart text-[19px] text-[#444] w-[22px] text-center"></i>
                        <span className="text-[15px] font-normal text-[#161823]">Liked videos</span>
                    </div>
                    <div className="flex items-center gap-[8px] text-[14px] text-[#73757f]">
                        Only you <i className="fas fa-chevron-right text-[12px] text-[#ccc]"></i>
                    </div>
                </div>

                <div className="w-full flex items-center justify-between px-[15px] py-[14px] bg-white border-b border-[#f1f1f2]">
                    <div className="flex items-center gap-[15px]">
                        <i className="far fa-bookmark text-[19px] text-[#444] w-[22px] text-center"></i>
                        <span className="text-[15px] font-normal text-[#161823]">Favorite sounds</span>
                    </div>
                    <div className="flex items-center gap-[8px] text-[14px] text-[#73757f]">
                        Off <i className="fas fa-chevron-right text-[12px] text-[#ccc]"></i>
                    </div>
                </div>

                <div className="w-full flex items-center justify-between px-[15px] py-[14px] bg-white border-b border-[#f1f1f2]">
                    <div className="flex items-center gap-[15px]">
                        <i className="fas fa-ban text-[19px] text-[#444] w-[22px] text-center"></i>
                        <span className="text-[15px] font-normal text-[#161823]">Blocked accounts</span>
                    </div>
                    <i className="fas fa-chevron-right text-[12px] text-[#ccc]"></i>
                </div>
            </main>
        </div>
    );
};

export default PrivacyPage;
