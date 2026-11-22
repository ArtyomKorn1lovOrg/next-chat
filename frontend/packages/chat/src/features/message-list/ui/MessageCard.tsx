'use client';

import { useMemo } from 'react';
import type { DateTime } from '@app/shared';
import type { Message } from '@app/chat/entities';

//b-chat-message_outgoing

interface MessageCardProps {
  item: Message;
}

const MessageCard = ({ item }: MessageCardProps) => {
  const dateTime = useMemo<string | null>(() => {
    if (!item.createdAt || !item.updatedAt) {
      return null;
    }
    if (item.updatedAt) {
      return item.updatedAt.isToday() ? item.updatedAt.formatedTime() : `${item.updatedAt.formatedDate()} ${item.updatedAt.formatedTime()}`;
    }
    return item.createdAt.isToday() ? item.createdAt.formatedTime() : `${item.createdAt.formatedDate()} ${item.createdAt.formatedTime()}`;
  }, [item.createdAt, item.updatedAt]);

  return (
    <li className="b-chat-message">
      <p className="b-chat-message__text">{item.text}</p>
      <div className="b-chat-message__meta">{dateTime && <time dateTime={dateTime}>{dateTime}</time>}</div>
    </li>
  );
};

export default MessageCard;
