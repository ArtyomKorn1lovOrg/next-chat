import type { Pagination } from '@app/shared';
import type { FindMessagePayload, MessageFormData, MessageCreate, MessageUpdate } from '@app/chat/entities/message/models';

type CreatedMessageParams = { chatId: number; formData: MessageFormData };

export const createFindPayload = (chatId: number, pagination: Pagination): FindMessagePayload => {
  return {
    chatId: chatId,
    pagination: pagination,
  };
};

export const createMessage = ({ chatId, formData }: CreatedMessageParams): MessageCreate => {
  return {
    chatId: chatId,
    text: formData.text,
  };
};

export const createUpdateMessage = ({ id, chatId, formData }: { id: number } & CreatedMessageParams): MessageUpdate => {
  return {
    id: id,
    chatId: chatId,
    text: formData.text,
  };
};
