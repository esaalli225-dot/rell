
import React from 'react';

const TopicItem: React.FC<{ icon: string; label: string }> = ({ icon, label }) => (
    <div className="flex items-center justify-between px-[15px] py-[16px] bg-white border-b border-[#f1f1f2] last:border-0 active:bg-gray-50">
        <div className="flex items-center gap-[15px]">
            <i className={`${icon} text-[19px] text-[#73757f] w-[22px] text-center`}></i>
            <span className="text-[15px] font-normal text-[#161823]">{label}</span>
        </div>
        <i className="fas fa-chevron-down text-[12px] text-[#ccc]"></i>
    </div>
);

const ReportProblemPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    return (
        <div className="w-full h-full bg-[#f8f8f8] text-black flex flex-col overflow-y-auto">
            <header className="px-[15px] py-[15px] flex items-center justify-between shrink-0 bg-white sticky top-0 z-20">
                <button onClick={onBack} className="w-[40px] flex items-center justify-start text-[20px]">
                    <i className="fas fa-arrow-left"></i>
                </button>
                <div className="flex gap-4">
                    <i className="fas fa-history text-gray-500 text-[18px]"></i>
                </div>
            </header>

            <main className="p-[15px] bg-white">
                <h1 className="text-[28px] font-bold mb-[20px]">Facing a problem?</h1>
                
                <div className="relative mb-[20px]">
                    <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                    <input 
                        type="text" 
                        placeholder="Search for an issue"
                        className="w-full bg-[#f1f1f2] rounded-lg py-2 pl-10 pr-4 text-[14px] outline-none"
                    />
                </div>

                <div className="text-[13px] font-semibold text-[#73757f] mb-[10px]">
                    Topics
                </div>

                <div className="rounded-xl border border-[#f1f1f2] overflow-hidden shadow-sm">
                    <TopicItem icon="fas fa-user" label="Account and profile" />
                    <TopicItem icon="fas fa-play-circle" label="Videos and sounds" />
                    <TopicItem icon="far fa-star" label="Follow/likes/comments" />
                    <TopicItem icon="far fa-bell" label="Notifications/messages" />
                    <TopicItem icon="fas fa-search" label="Feed/search/share" />
                    <TopicItem icon="fas fa-exclamation-triangle" label="Crashing/lagging/network" />
                    <TopicItem icon="fas fa-th-large" label="Suggestion" />
                    <TopicItem icon="fas fa-shield-alt" label="Privacy/Report abuse" />
                    <TopicItem icon="fas fa-bullhorn" label="Promote" />
                </div>

                <button className="w-full mt-[30px] bg-[#f1f1f2] text-gray-800 font-bold py-[14px] rounded-lg active:scale-95 transition-all">
                    Submit a report
                </button>
            </main>
        </div>
    );
};

export default ReportProblemPage;
