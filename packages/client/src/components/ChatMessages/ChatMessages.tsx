import React, { useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { SimulatedLabel } from '../SimulatedLabel';

export type Message = {
  content: string;
  role: 'user' | 'bot';
  simulated?: boolean;
};

type MessagesProps = {
  messages: Message[];
};
export const ChatMessages = ({ messages }: MessagesProps) => {
  const lastMessageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    lastMessageRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleCopy = (e: React.ClipboardEvent<HTMLParagraphElement>) => {
    const selection: string = window.getSelection()?.toString().trim() || '';
    if (selection) {
      e.preventDefault();
      e.clipboardData.setData('text/plain', selection);
    }
  };

  return (
    <>
      {messages.map((message, index) => (
        <div
          key={index}
          ref={index === messages.length - 1 ? lastMessageRef : null}
          className={`px-3 py-1 max-w-[85%] break-words rounded-xl ${message.role === 'user' ? 'bg-blue-600 text-white self-end rounded-xl w-fit' : 'bg-gray-100 text-black self-start rounded-xl w-fit'}`}
          onCopy={handleCopy}
        >
          {message.simulated && <SimulatedLabel>Simuliran odgovor</SimulatedLabel>}
          <div className="markdown">
            <ReactMarkdown>{message.content}</ReactMarkdown>
          </div>
        </div>
      ))}
    </>
  );
};
