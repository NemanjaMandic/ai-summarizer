import { useState } from 'react';
import { FaCommentDots, FaXmark } from 'react-icons/fa6';
import { ChatBot } from '../ChatBot';

export const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Prozor ostaje montiran i kada je zatvoren, da se razgovor ne bi izgubio. */}
      <section
        aria-label="AI asistent"
        className={`fixed inset-x-4 top-4 bottom-24 z-20 flex-col overflow-hidden rounded-2xl border bg-background shadow-xl sm:left-auto sm:top-auto sm:h-[40rem] sm:max-h-[calc(100dvh-8rem)] sm:w-96 ${isOpen ? 'flex' : 'hidden'}`}
      >
        <div className="border-b px-4 py-3">
          <h2 className="font-semibold">AI asistent</h2>
          <p className="text-sm text-muted-foreground">
            Pitajte o proizvodima, dostavi ili garanciji
          </p>
        </div>
        <div className="min-h-0 flex-1 p-3">
          <ChatBot />
        </div>
      </section>

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Zatvori AI asistenta' : 'Otvori AI asistenta'}
        className="fixed right-4 bottom-4 z-20 flex size-14 cursor-pointer items-center justify-center rounded-full bg-blue-600 text-2xl text-white shadow-lg hover:bg-blue-700"
      >
        {isOpen ? <FaXmark /> : <FaCommentDots />}
      </button>
    </>
  );
};
