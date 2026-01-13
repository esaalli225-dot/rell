import React from 'react';
import { User } from '../types';

interface ManageAccountPageProps {
  user: User;
  onBack: () => void;
}

const ManageAccountItem: React.FC<{ label: string; value?: string; onClick?: () => void }> = ({ label, value, onClick }) => (
  <button 
    onClick={onClick}
    className="w-full flex items-center justify-between px-[15px] py-[14px] bg-white active:bg-[#f0f0f0] transition-colors border-b border-[#f1f1f2] last:border-0"
  >
    <span className="text-[15px] font-normal text-[#161823]">{label}</span>
    <div className="flex items-center gap-[8px] text-[14px] text-[#73757f]">
      {value && <span>{value}</span>}
      <i className="fas fa-chevron-right text-[12px] text-[#ccc]"></i>
    </div>
  </button>
);

const ManageAccountPage: React.FC<ManageAccountPageProps> = ({ user, onBack }) => {
  return (
    <div className="w-full h-full bg-white text-black flex flex-col overflow-y-auto">
      {/* Header */}
      <header className="px-[15px] py-[20px] flex items-center shrink-0 border-b border-[#f1f1f2] bg-white sticky top-0 z-20">
        <button onClick={onBack} className="w-[40px] flex items-center justify-start text-[20px] cursor-pointer">
          <i className="fas fa-arrow-left"></i>
        </button>
        <h1 className="flex-grow text-center text-[17px] font-bold pr-[40px]">Manage account</h1>
      </header>

      <main className="flex-grow">
        <ManageAccountItem label="Email" value="e***1@gmail.com" />
        <ManageAccountItem label="Password" />
        <ManageAccountItem label="Date of birth" value="Aug 31, 2003" />
      </main>
    </div>
  );
};

export default ManageAccountPage;