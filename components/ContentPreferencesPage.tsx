
import React from 'react';

const ContentPreferencesPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    return (
        <div className="w-full h-full bg-white text-black flex flex-col overflow-y-auto">
            <header className="px-[15px] py-[20px] flex items-center shrink-0 border-b border-[#f1f1f2] bg-white sticky top-0 z-20">
                <button onClick={onBack} className="w-[40px] flex items-center justify-start text-[20px]">
                    <i className="fas fa-arrow-left"></i>
                </button>
                <h1 className="flex-grow text-center text-[17px] font-bold pr-[40px]">Content preferences</h1>
            </header>

            <main>
                <div className="w-full flex items-center justify-between px-[15px] py-[14px] bg-white border-b border-[#f1f1f2]">
                    <span className="text-[15px] font-normal text-[#161823]">Filter keywords</span>
                    <div className="flex items-center gap-[8px] text-[14px] text-[#73757f]">
                        0 <i className="fas fa-chevron-right text-[12px] text-[#ccc]"></i>
                    </div>
                </div>

                <div className="w-full flex items-center justify-between px-[15px] py-[14px] bg-white border-b border-[#f1f1f2]">
                    <span className="text-[15px] font-normal text-[#161823]">STEM feed</span>
                    <div className="flex items-center gap-[8px] text-[14px] text-[#73757f]">
                        On <i className="fas fa-chevron-right text-[12px] text-[#ccc]"></i>
                    </div>
                </div>

                <div className="w-full flex items-center justify-between px-[15px] py-[14px] bg-white border-b border-[#f1f1f2]">
                    <span className="text-[15px] font-normal text-[#161823]">Restricted Mode</span>
                    <div className="flex items-center gap-[8px] text-[14px] text-[#73757f]">
                        Off <i className="fas fa-chevron-right text-[12px] text-[#ccc]"></i>
                    </div>
                </div>

                <div className="w-full flex items-center justify-between px-[15px] py-[14px] bg-white border-b border-[#f1f1f2]">
                    <span className="text-[15px] font-normal text-[#161823]">Refresh your For You feed</span>
                    <i className="fas fa-chevron-right text-[12px] text-[#ccc]"></i>
                </div>
            </main>
        </div>
    );
};

export default ContentPreferencesPage;
