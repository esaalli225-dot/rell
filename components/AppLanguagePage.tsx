
import React, { useState } from 'react';

const languages = [
    "English", "العربية", "Deutsch (Deutschland)", "Español", "Français", 
    "Bahasa Indonesia (Indonesia)", "日本語 (日本)", "한국어 (대한민국)", 
    "Bahasa Melayu (Malaysia)", "Русский (Россия)", "ไทย (ไทย)", "Türkçe (Türkiye)", 
    "Tiếng Việt (Việt Nam)", "繁體中文", "简体中文", "Basa Jawa (Indonesia)", 
    "Cebuano (Pilipinas)", "Čeština (Česká republika)", "Italiano (Italia)", 
    "Magyar (Magyarország)", "Nederlands (Nederland)", "Polski (Polska)", 
    "Português (Brasil)", "Română (Romania)", "Svenska (Sverige)", 
    "Filipino (Pilipinas)", "Ελληνικά (Ελλάδα)", "Українська (Україনা)", 
    "اردو", "हिंदी", "বাঙালি (ভারত)", "Kiswahili"
];

const AppLanguagePage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [selected, setSelected] = useState("English");

    return (
        <div className="w-full h-full bg-white text-black flex flex-col overflow-y-auto">
            <header className="px-[15px] py-[20px] flex items-center shrink-0 border-b border-[#f1f1f2] bg-white sticky top-0 z-20">
                <button onClick={onBack} className="text-[15px] text-[#888] font-normal">
                    Cancel
                </button>
                <h1 className="flex-grow text-center text-[17px] font-bold">App language</h1>
                <button onClick={onBack} className="text-[15px] text-[#fe2c55] font-bold">
                    Done
                </button>
            </header>

            <main>
                {languages.map((lang) => (
                    <button 
                        key={lang}
                        onClick={() => setSelected(lang)}
                        className="w-full flex items-center justify-between px-[15px] py-[14px] bg-white border-b border-[#f1f1f2] active:bg-gray-50"
                    >
                        <span className="text-[15px] font-normal text-[#161823]">{lang}</span>
                        <div className={`w-5 h-5 rounded-full border ${selected === lang ? 'border-[#fe2c55] bg-[#fe2c55]' : 'border-gray-300'} flex items-center justify-center`}>
                            {selected === lang && <div className="w-2 h-2 rounded-full bg-white"></div>}
                        </div>
                    </button>
                ))}
            </main>
        </div>
    );
};

export default AppLanguagePage;
