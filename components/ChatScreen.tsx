
import React, { useState, useEffect, useRef } from 'react';
import type { Conversation, User, Message } from '../types';
import MessageBubble from './MessageBubble';
import { CloseIcon } from '../constants';

interface ChatScreenProps {
  conversation: Conversation;
  loggedInUser: User;
  allUsers: User[];
  onSendMessage: (conversationId: number, message: Omit<Message, 'id' | 'senderId'>) => void;
  onBack: () => void;
  onSelectUser: (user: User) => void;
}

const ChatScreen: React.FC<ChatScreenProps> = ({ conversation, loggedInUser, allUsers, onSendMessage, onBack, onSelectUser }) => {
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [recordTime, setRecordTime] = useState(0);
  const [activeCall, setActiveCall] = useState<'voice' | 'video' | null>(null);
  const messagesAreaRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | null>(null);

  const otherParticipantId = conversation.participantIds.find(id => id !== loggedInUser.username);
  const otherUser = allUsers.find(u => u.username === otherParticipantId);

  useEffect(() => {
    if (messagesAreaRef.current) {
      messagesAreaRef.current.scrollTop = messagesAreaRef.current.scrollHeight;
    }
  }, [conversation.messages, isTyping]);

  // Simulate typing when a message is sent and we're waiting for a reply
  useEffect(() => {
    const lastMessage = conversation.messages[conversation.messages.length - 1];
    if (lastMessage && lastMessage.senderId === loggedInUser.username) {
        setIsTyping(true);
        const timeout = setTimeout(() => setIsTyping(false), 2500);
        return () => clearTimeout(timeout);
    }
  }, [conversation.messages.length, loggedInUser.username]);

  useEffect(() => {
    if (isRecording) {
      timerRef.current = window.setInterval(() => {
        setRecordTime(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      setRecordTime(0);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isRecording]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSend = () => {
    const trimmedText = inputText.trim();
    if (!trimmedText && !inputText) { 
        const emojiMessage: Omit<Message, 'id' | 'senderId'> = {
            text: '👍',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            type: 'emoji',
            emoji: '👍',
        };
        onSendMessage(conversation.id, emojiMessage);
    } else if (trimmedText) {
        const textMessage: Omit<Message, 'id' | 'senderId'> = {
            text: trimmedText,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            type: 'text',
        };
        onSendMessage(conversation.id, textMessage);
    }
    setInputText('');
  };
  
  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageMessage: Omit<Message, 'id' | 'senderId'> = {
          text: 'Shared a photo',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          type: 'image',
          imageUrl: reader.result as string
        };
        onSendMessage(conversation.id, imageMessage);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVoiceSend = () => {
    const audioMessage: Omit<Message, 'id' | 'senderId'> = {
      text: 'Audio message',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'audio',
      audioData: { duration: formatTime(recordTime) }
    };
    onSendMessage(conversation.id, audioMessage);
    setIsRecording(false);
  };

  const startCall = (type: 'voice' | 'video') => {
    setActiveCall(type);
    setTimeout(() => setActiveCall(null), 5000); 
  };

  if (!otherUser) return null;

  return (
    <div className="w-full h-full bg-white text-black flex flex-col relative overflow-hidden">
      {/* Call Overlay */}
      {activeCall && (
        <div className="absolute inset-0 bg-black/90 z-50 flex flex-col items-center justify-center text-white animate-fade-in">
          <img src={otherUser.avatar} className="w-24 h-24 rounded-full border-4 border-cyan-500 mb-6 object-cover" alt="" />
          <h2 className="text-2xl font-bold">{otherUser.name}</h2>
          <p className="text-cyan-400 mt-2 animate-pulse">{activeCall === 'video' ? 'Video Calling...' : 'Calling...'}</p>
          <div className="mt-20 flex gap-10">
            <button onClick={() => setActiveCall(null)} className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center text-2xl">
              <i className="fas fa-phone-slash"></i>
            </button>
            <button className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-2xl">
              <i className="fas fa-phone"></i>
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="p-2.5 flex items-center shadow-sm z-10 bg-white border-b border-gray-100">
        <button onClick={onBack} className="text-2xl text-[#0084ff] mr-4 p-1.5">
          <i className="fas fa-arrow-left"></i>
        </button>
        <div className="flex-grow flex items-center cursor-pointer" onClick={() => onSelectUser(otherUser)}>
          <img src={otherUser.avatar} alt={otherUser.name} className="w-10 h-10 rounded-full mr-2.5 object-cover" />
          <div>
            <h3 className="text-base font-semibold leading-tight">{otherUser.name}</h3>
            <p className="text-xs text-green-500 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Active now
            </p>
          </div>
        </div>
        <div className="flex items-center text-[#0084ff] text-xl gap-5 px-2">
          <button onClick={() => startCall('voice')}><i className="fas fa-phone-alt"></i></button>
          <button onClick={() => startCall('video')}><i className="fas fa-video"></i></button>
          <button><i className="fas fa-info-circle"></i></button>
        </div>
      </header>
      
      {/* Messages Body */}
      <main ref={messagesAreaRef} className="flex-grow overflow-y-auto p-4 bg-white space-y-2">
        <div className="text-center py-6 border-b border-gray-50 mb-4">
            <img src={otherUser.avatar} className="w-20 h-20 rounded-full mx-auto mb-2 object-cover ring-2 ring-gray-100" alt="" />
            <h4 className="font-bold text-lg">{otherUser.name}</h4>
            <p className="text-xs text-gray-500 mb-4">{otherUser.username} • 10K followers</p>
            <button onClick={() => onSelectUser(otherUser)} className="bg-gray-100 px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors">View Profile</button>
        </div>
        <div className="flex flex-col gap-2">
          {conversation.messages.map(message => (
            <MessageBubble 
              key={message.id} 
              message={message} 
              otherUserAvatar={otherUser.avatar}
              loggedInUsername={loggedInUser.username}
            />
          ))}
          {isTyping && (
             <div className="flex items-end gap-2 max-w-[80%] animate-pulse">
                <img src={otherUser.avatar} className="w-7 h-7 rounded-full mb-1 object-cover shrink-0" alt="avatar" />
                <div className="bg-gray-100 py-2 px-4 rounded-2xl rounded-bl-sm">
                    <div className="flex gap-1">
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                    </div>
                </div>
             </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="p-2.5 flex items-center border-t border-gray-200 bg-white min-h-[60px]">
        {!isRecording ? (
          <>
            <div className="flex items-center text-[#0084ff] text-xl gap-4 px-2">
                <button className="hover:scale-110 active:scale-95 transition-transform"><i className="fas fa-plus-circle"></i></button>
                <button onClick={() => fileInputRef.current?.click()} className="hover:scale-110 active:scale-95 transition-transform"><i className="fas fa-camera"></i></button>
                <button onClick={() => fileInputRef.current?.click()} className="hover:scale-110 active:scale-95 transition-transform"><i className="fas fa-image"></i></button>
                <button onClick={() => setIsRecording(true)} className="hover:scale-110 active:scale-95 transition-transform"><i className="fas fa-microphone"></i></button>
                <input type="file" ref={fileInputRef} onChange={handleImageSelect} accept="image/*" className="hidden" />
            </div>
            <div className="flex-grow bg-gray-100 rounded-2xl px-3.5 py-2 flex items-center mx-2 transition-all">
                <input 
                    type="text"
                    placeholder="Message..."
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    className="w-full bg-transparent border-none outline-none text-base"
                />
                 <i className="fas fa-smile text-gray-500 text-xl cursor-pointer hover:text-gray-700"></i>
            </div>
            <button onClick={handleSend} className="text-[#0084ff] text-2xl px-2 transform transition-transform active:scale-90 hover:scale-110">
                 <i className={`fas ${inputText.trim().length > 0 ? 'fa-paper-plane' : 'fa-thumbs-up'}`}></i>
            </button>
          </>
        ) : (
          <div className="flex-grow flex items-center justify-between px-4 bg-red-50 py-3 rounded-2xl animate-slide-up">
            <div className="flex items-center gap-3 text-red-500">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
              <span className="font-mono font-bold">{formatTime(recordTime)}</span>
            </div>
            <p className="text-gray-500 text-sm italic">Recording voice...</p>
            <div className="flex gap-4">
              <button onClick={() => setIsRecording(false)} className="text-gray-400 font-bold hover:text-gray-600 transition-colors">Cancel</button>
              <button onClick={handleVoiceSend} className="bg-red-500 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors active:scale-90">
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
          </div>
        )}
      </footer>
      <style>{`
        @keyframes slide-up { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .animate-slide-up { animation: slide-up 0.2s ease-out; }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
      `}</style>
    </div>
  );
};

export default ChatScreen;
