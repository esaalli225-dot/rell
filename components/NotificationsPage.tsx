
import React from 'react';

const NotificationToggle: React.FC<{ label: string; checked?: boolean }> = ({ label, checked = true }) => (
    <div className="flex items-center justify-between px-[15px] py-[14px] bg-white border-b border-[#f1f1f2]">
        <span className="text-[15px] font-normal text-[#161823]">{label}</span>
        <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" defaultChecked={checked} className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#25d366]"></div>
        </label>
    </div>
);

const NotificationsPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    return (
        <div className="w-full h-full bg-white text-black flex flex-col overflow-y-auto">
            <header className="px-[15px] py-[20px] flex items-center shrink-0 border-b border-[#f1f1f2] bg-white sticky top-0 z-20">
                <button onClick={onBack} className="w-[40px] flex items-center justify-start text-[20px]">
                    <i className="fas fa-arrow-left"></i>
                </button>
                <h1 className="flex-grow text-center text-[17px] font-bold pr-[40px]">Notifications</h1>
            </header>

            <main>
                <div className="w-full flex items-center justify-between px-[15px] py-[14px] bg-white border-b border-[#f1f1f2]">
                    <span className="text-[15px] font-normal text-[#161823]">In-app notifications</span>
                    <i className="fas fa-chevron-right text-[12px] text-[#ccc]"></i>
                </div>
                <div className="w-full flex items-center justify-between px-[15px] py-[14px] bg-white border-b border-[#f1f1f2]">
                    <span className="text-[15px] font-normal text-[#161823]">Push notification schedule</span>
                    <i className="fas fa-chevron-right text-[12px] text-[#ccc]"></i>
                </div>

                <div className="px-[15px] pt-[18px] pb-[8px] text-[12px] font-semibold text-[#73757f] uppercase tracking-[1px] bg-[#f8f8f8]">
                    Interactions
                </div>
                <NotificationToggle label="Likes" />
                <NotificationToggle label="Comments" />
                <NotificationToggle label="New followers" />
                <NotificationToggle label="Mentions" />
                <NotificationToggle label="Profile views" />
                <NotificationToggle label="Repost" />
                <NotificationToggle label="Streaks" />

                <div className="px-[15px] pt-[18px] pb-[8px] text-[12px] font-semibold text-[#73757f] uppercase tracking-[1px] bg-[#f8f8f8]">
                    Messages
                </div>
                <NotificationToggle label="Direct messages" />
                <NotificationToggle label="Show preview text" />

                <div className="px-[15px] pt-[18px] pb-[8px] text-[12px] font-semibold text-[#73757f] uppercase tracking-[1px] bg-[#f8f8f8]">
                    Video updates
                </div>
                <NotificationToggle label="Videos from accounts you follow" />
                <NotificationToggle label="Videos reposted from your friends" />
                <NotificationToggle label="Video suggestions" />
                <NotificationToggle label="Videos from people you may know" />

                <div className="px-[15px] pt-[18px] pb-[8px] text-[12px] font-semibold text-[#73757f] uppercase tracking-[1px] bg-[#f8f8f8]">
                    Other
                </div>
                <div className="w-full flex items-center justify-between px-[15px] py-[14px] bg-white border-b border-[#f1f1f2]">
                    <span className="text-[15px] font-normal text-[#161823]">Email notifications</span>
                    <i className="fas fa-chevron-right text-[12px] text-[#ccc]"></i>
                </div>
            </main>
        </div>
    );
};

export default NotificationsPage;
