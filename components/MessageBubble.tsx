
import React from 'react';
import type { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
  otherUserAvatar: string;
  loggedInUsername: string;
}

const AudioMessage: React.FC<{ message: Message, isOutgoing: boolean }> = ({ message, isOutgoing }) => (
    <div className={`flex items-center py-2.5 px-3.5 rounded-2xl w-56 ${isOutgoing ? 'bg-[#0084ff]' : 'bg-gray-200'}`}>
        <div className={`w-7 h-7 rounded-full flex justify-center items-center mr-2.5 text-sm ${isOutgoing ? 'bg-white text-[#0084ff]' : 'bg-white text-black'}`}>
            <i className="fas fa-play"></i>
        </div>
        <div className="flex-grow h-5 flex items-center gap-0.5">
            {[10, 15, 8, 18, 12, 14, 9, 16].map((h, i) => (
                <div key={i} className={`w-0.5 rounded-sm ${isOutgoing ? 'bg-white' : 'bg-gray-400'}`} style={{ height: `${h}px`, animation: `wave 1s infinite ${i * 0.1}s` }}></div>
            ))}
        </div>
        <span className={`text-[10px] ml-2 ${isOutgoing ? 'text-blue-100' : 'text-gray-500'}`}>{message.audioData?.duration}</span>
    </div>
);

const EmojiMessage: React.FC<{ isOutgoing: boolean; emoji?: string }> = ({ isOutgoing, emoji }) => (
    <div className={`text-5xl cursor-pointer py-1 ${isOutgoing ? 'self-end' : 'ml-9'}`}>
        {emoji === '👍' ? <i className="fas fa-thumbs-up text-[#0084ff]"></i> : emoji}
    </div>
);

const ImageMessage: React.FC<{ message: Message; isOutgoing: boolean }> = ({ message, isOutgoing }) => (
  <div className={`max-w-[240px] rounded-2xl overflow-hidden ${isOutgoing ? 'self-end' : ''} border border-gray-100`}>
    <img src={message.imageUrl} className="w-full h-auto object-cover" alt="Sent" />
  </div>
);

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, otherUserAvatar, loggedInUsername }) => {
    const isOutgoing = message.senderId === loggedInUsername;

    if (message.type === 'emoji') {
        return <EmojiMessage isOutgoing={isOutgoing} emoji={message.emoji} />;
    }

    if (message.type === 'image') {
        return (
          <div className={`flex flex-col ${isOutgoing ? 'items-end' : 'items-start gap-2 flex-row'}`}>
              {!isOutgoing && <img src={otherUserAvatar} className="w-7 h-7 rounded-full object-cover self-end mb-1" alt="" />}
              <ImageMessage message={message} isOutgoing={isOutgoing} />
              <span className="text-[10px] text-gray-400 mt-0.5 px-1">{message.timestamp}</span>
          </div>
        );
    }

    if (isOutgoing) {
        return (
            <div className="self-end flex flex-col items-end max-w-[80%]">
                {message.type === 'audio' ? (
                    <AudioMessage message={message} isOutgoing={isOutgoing} />
                ) : (
                    <div className="bg-[#0084ff] text-white py-2.5 px-4 rounded-2xl rounded-br-sm shadow-sm">
                        <p className="text-[15px] leading-snug">{message.text}</p>
                    </div>
                )}
                <span className="text-[10px] text-gray-400 mt-1">{message.timestamp}</span>
            </div>
        );
    }

    return (
        <div className="flex items-end gap-2 max-w-[80%] group">
            <img src={otherUserAvatar} className="w-7 h-7 rounded-full mb-1 object-cover shrink-0" alt="avatar" />
            <div className="flex flex-col">
                {message.type === 'audio' ? (
                    <AudioMessage message={message} isOutgoing={isOutgoing} />
                ) : (
                    <div className="bg-gray-100 text-black py-2.5 px-4 rounded-2xl rounded-bl-sm shadow-sm">
                        <p className="text-[15px] leading-snug">{message.text}</p>
                    </div>
                )}
                <span className="text-[10px] text-gray-400 mt-1">{message.timestamp}</span>
            </div>
        </div>
    );
};

export default MessageBubble;
