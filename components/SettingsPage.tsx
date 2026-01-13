
import React from 'react';

interface SettingsItemProps {
    icon?: React.ReactNode;
    label: string;
    value?: string;
    onClick?: () => void;
    className?: string;
}

const SettingsItem: React.FC<SettingsItemProps> = ({ icon, label, value, onClick, className = "" }) => (
    <button 
        onClick={onClick}
        className={`w-full flex items-center justify-between px-[15px] py-[14px] bg-white active:bg-[#f0f0f0] transition-colors border-b border-[#f1f1f2] last:border-0 ${className}`}
    >
        <div className="flex items-center gap-[15px]">
            {icon && <div className="w-[22px] flex items-center justify-center text-[19px] text-[#444]">{icon}</div>}
            <span className="text-[15px] font-normal text-[#161823]">{label}</span>
        </div>
        <div className="flex items-center gap-[8px] text-[14px] text-[#73757f]">
            {value && <span>{value}</span>}
            <i className="fas fa-chevron-right text-[12px] text-[#ccc]"></i>
        </div>
    </button>
);

const SectionHeader: React.FC<{ title: string }> = ({ title }) => (
    <div className="px-[15px] pt-[18px] pb-[8px] text-[12px] font-semibold text-[#73757f] uppercase tracking-[1px] bg-[#f8f8f8]">
        {title}
    </div>
);

interface SettingsPageProps {
    onBack: () => void;
    onLogout: () => void;
    onNavigateManageAccount?: () => void;
    onNavigatePrivacy?: () => void;
    onNavigateNotifications?: () => void;
    onNavigateContentPreferences?: () => void;
    onNavigateLanguage?: () => void;
    onNavigateDisplay?: () => void;
    onNavigateReportProblem?: () => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ 
    onBack, onLogout, onNavigateManageAccount, onNavigatePrivacy, 
    onNavigateNotifications, onNavigateContentPreferences, 
    onNavigateLanguage, onNavigateDisplay, onNavigateReportProblem 
}) => {
    return (
        <div className="w-full h-full bg-white text-black flex flex-col overflow-y-auto">
            {/* Header */}
            <header className="px-[15px] py-[20px] flex items-center shrink-0 border-b border-[#f1f1f2] bg-white sticky top-0 z-20">
                <button onClick={onBack} className="w-[40px] flex items-center justify-start text-[20px] cursor-pointer">
                    <i className="fas fa-arrow-left"></i>
                </button>
                <h1 className="flex-grow text-center text-[17px] font-bold pr-[40px]">Settings and privacy</h1>
            </header>

            <main className="flex-grow">
                {/* ACCOUNT */}
                <SectionHeader title="Account" />
                <SettingsItem 
                    icon={<i className="far fa-user"></i>} 
                    label="Manage account" 
                    onClick={onNavigateManageAccount}
                />
                <SettingsItem 
                    icon={<i className="fas fa-lock"></i>} 
                    label="Privacy" 
                    onClick={onNavigatePrivacy}
                />
                
                {/* CONTENT & ACTIVITY */}
                <SectionHeader title="Content & Activity" />
                <SettingsItem 
                    icon={<i className="fas fa-video"></i>} 
                    label="Content preferences" 
                    onClick={onNavigateContentPreferences}
                />
                <SettingsItem 
                    icon={<i className="far fa-bell"></i>} 
                    label="Notifications" 
                    onClick={onNavigateNotifications}
                />
                <SettingsItem 
                    icon={<i className="fas fa-bullhorn"></i>} 
                    label="Ads" 
                />
                <SettingsItem 
                    icon={<i className="fas fa-language"></i>} 
                    label="App language" 
                    value="English" 
                    onClick={onNavigateLanguage}
                />
                <SettingsItem 
                    icon={<i className="fas fa-eye"></i>} 
                    label="Display" 
                    onClick={onNavigateDisplay}
                />

                {/* CACHE & CELLULAR DATA */}
                <SectionHeader title="Cache & Cellular Data" />
                <SettingsItem icon={<i className="far fa-trash-can"></i>} label="Free up space" value="37.40 MB" />
                <SettingsItem icon={<i className="fas fa-cloud-download-alt"></i>} label="Offline videos" />

                {/* SUPPORT */}
                <SectionHeader title="Support" />
                <SettingsItem 
                    icon={<i className="fas fa-pen-nib"></i>} 
                    label="Report a Problem" 
                    onClick={onNavigateReportProblem}
                />

                {/* Logout */}
                <button 
                    onClick={onLogout}
                    className="w-full mt-[20px] px-[15px] py-[15px] flex items-center gap-[15px] border-t border-[#f1f1f2] hover:bg-gray-50 active:bg-gray-100 transition-colors"
                >
                    <i className="fas fa-sign-out-alt text-[19px] text-[#444] w-[22px] text-center"></i>
                    <span className="text-[15px] font-normal text-[#161823]">Log out</span>
                </button>
                
                <div className="text-center text-[12px] text-[#ccc] py-[20px] pb-[40px]">
                    v41.7.4 (410704)
                </div>
            </main>
        </div>
    );
};

export default SettingsPage;
