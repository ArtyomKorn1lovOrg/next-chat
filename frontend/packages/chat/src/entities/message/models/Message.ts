import type { DateTime } from '@app/shared';

interface Message {
  id: number;
  senderId: number;
  receiverId: number;
  chatId: number;
  text: string;
  createdAt?: DateTime | null;
  updatedAt?: DateTime | null;
}

export default Message;
