
import React, { useState } from 'react';

const DisplayAccessibilityPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [mode, setMode] = useState<'light' | 'dark'>('light');

    return (
        <div className="w-full h-full bg-white text-black flex flex-col overflow-y-auto">
            <header className="px-[15px] py-[20px] flex items-center shrink-0 border-b border-[#f1f1f2] bg-white sticky top-0 z-20">
                <button onClick={onBack} className="w-[40px] flex items-center justify-start text-[20px]">
                    <i className="fas fa-arrow-left"></i>
                </button>
                <h1 className="flex-grow text-center text-[17px] font-bold pr-[40px]">Display & accessibility</h1>
            </header>

            <main className="p-[15px]">
                <div className="text-[12px] font-semibold text-[#73757f] uppercase tracking-[1px] mb-[20px]">
                    Display
                </div>

                <div className="flex gap-[30px] justify-center mb-[40px]">
                    <button onClick={() => setMode('light')} className="flex flex-col items-center gap-[10px]">
                        <div className="w-[80px] h-[120px] bg-gray-100 rounded-lg border flex flex-col p-2 gap-1">
                            <div className="w-full h-4 bg-gray-300 rounded-sm"></div>
                            <div className="grid grid-cols-3 gap-1 flex-grow">
                                {[...Array(9)].map((_, i) => <div key={i} className="bg-gray-200 rounded-sm"></div>)}
                            </div>
                        </div>
                        <span className="text-[14px] font-bold">Light</span>
                        <div className={`w-5 h-5 rounded-full border ${mode === 'light' ? 'border-[#fe2c55] bg-[#fe2c55]' : 'border-gray-300'} flex items-center justify-center`}>
                            {mode === 'light' && <div className="w-2 h-2 rounded-full bg-white"></div>}
                        </div>
                    </button>

                    <button onClick={() => setMode('dark')} className="flex flex-col items-center gap-[10px]">
                        <div className="w-[80px] h-[120px] bg-[#161823] rounded-lg border border-gray-700 flex flex-col p-2 gap-1">
                            <div className="w-full h-4 bg-gray-600 rounded-sm"></div>
                            <div className="grid grid-cols-3 gap-1 flex-grow">
                                {[...Array(9)].map((_, i) => <div key={i} className="bg-gray-700 rounded-sm"></div>)}
                            </div>
                        </div>
                        <span className="text-[14px] font-bold">Dark</span>
                        <span className="text-[10px] text-gray-400 mt-[-5px]">Power-saving</span>
                        <div className={`w-5 h-5 rounded-full border ${mode === 'dark' ? 'border-[#fe2c55] bg-[#fe2c55]' : 'border-gray-300'} flex items-center justify-center`}>
                            {mode === 'dark' && <div className="w-2 h-2 rounded-full bg-white"></div>}
                        </div>
                    </button>
                </div>

                <div className="flex items-center justify-between py-2 mb-[30px]">
                    <div>
                        <div className="text-[15px] font-normal">Use device settings</div>
                        <div className="text-[12px] text-gray-400">Match appearance to your device's Display & Brightness settings.</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#25d366]"></div>
                    </label>
                </div>

                <div className="text-[12px] font-semibold text-[#73757f] uppercase tracking-[1px] mb-[20px]">
                    Sound
                </div>
                <div className="flex items-center justify-between py-2 mb-[30px]">
                    <div>
                        <div className="text-[15px] font-normal">Auto volume adjustment</div>
                        <div className="text-[12px] text-gray-400">The video volume will be auto-adjusted when you open the app, especially when it is too high.</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#25d366]"></div>
                    </label>
                </div>
            </main>
        </div>
    );
};

export default DisplayAccessibilityPage;
