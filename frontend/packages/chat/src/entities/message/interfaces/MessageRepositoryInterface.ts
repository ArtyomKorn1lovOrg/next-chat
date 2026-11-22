import type { CommonResponse } from '@app/shared';
import type { MessagesResponse, FindMessagePayload, MessageCreate, MessageUpdate } from '@app/chat/entities/message/models';

interface MessageRepositoryInterface {
  find(payload: FindMessagePayload): Promise<MessagesResponse>;
  create(createdMessage: MessageCreate): Promise<CommonResponse>;
  update(updatedMessage: MessageUpdate): Promise<CommonResponse>;
  delete(id: number): Promise<CommonResponse>;
}

export default MessageRepositoryInterface;
