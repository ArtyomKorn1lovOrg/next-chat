'use client';

import { useMemo } from 'react';
import type { DateTime } from '@app/shared';
import type { ChatStore, Message } from '@app/chat/entities';
import { useChatStore } from '@app/chat/entities';
import MessageCard from '@app/chat/features/message-list/ui/MessageCard';

const MessageList = () => {
  const messageList = useChatStore<Message[]>((store: ChatStore) => store.messages);

  const chatDate = useMemo<string | null>(() => {
    const message: Message | undefined = messageList.pop();
    if (!message) {
      return null;
    }
    const date: DateTime | null | undefined = message.updatedAt ? message.updatedAt : message.createdAt;
    if (!date) {
      return null;
    }
    return date.isToday() ? `Сегодня` : `Последнее сообщение ${date.formatedDate()}`;
  }, [messageList]);

  return (
    <section className="b-chat__history">
      {messageList.length > 0 ? (
        <ol className="b-chat__messages">
          {chatDate && <li className="b-chat__date">{chatDate}</li>}
          {messageList.map((item: Message) => (
            <MessageCard
              key={item.id}
              item={item}
            />
          ))}
        </ol>
      ) : (
        <p>В чате ещё не было сообщений</p>
      )}
    </section>
  );
};

export default MessageList;
