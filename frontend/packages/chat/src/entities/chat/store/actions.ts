import type { StoreApi } from 'zustand';
import { DependencyContainer, PaginationFactory, type ResponseException, type CommonResponse } from '@app/shared';
import type { MessagesResponse, MessageCreate, MessageUpdate, Message } from '@app/chat/entities/message/models';
import type { MessageRepositoryInterface } from '@app/chat/entities/message/interfaces';
import { MessageRepositoryServiceId } from '@app/chat/entities/message/service-ids';
import { MessageFactory } from '@app/chat/entities/message/factories';
import type { ChatStoreActions } from '@app/chat/entities/chat/interfaces';
import type ChatStore from '@app/chat/entities/chat/store/type';

const messageRepository: MessageRepositoryInterface = DependencyContainer.get(MessageRepositoryServiceId);

type SetState = StoreApi<ChatStore>['setState'];
type GetState = StoreApi<ChatStore>['getState'];

const createActions = (set: SetState, _: GetState): ChatStoreActions => ({
  async selectChat(this: ChatStore, chatId: number): Promise<void> {
    set((_) => ({
      chat: {
        id: chatId,
        name: 'Зелёный чат',
        userIds: [1, 2],
      },
    }));
    await this.findMessages(true);
  },
  async findMessages(this: ChatStore, refresh: boolean = false): Promise<void> {
    try {
      if (!this.pagination || !this.chat) {
        return;
      }
      set((_) => ({
        isLoadingMessages: true,
      }));
      const response: MessagesResponse = await messageRepository.find(MessageFactory.createFindPayload(this.chat.id, this.pagination));
      set((state) => ({
        messages: refresh ? response.items : [...state.messages, ...response.items],
        pagination: PaginationFactory.createFromResponse(response.pagination),
        isLoadingMessages: false,
        canLoadingMessages: !!this.pagination && response.items.length >= this.pagination?.perPage,
      }));
    } catch (_) {
      set((_) => ({
        isLoadingMessages: false,
      }));
    }
  },
  async addMessage(this: ChatStore): Promise<void> {
    try {
      if (!this.chat || !this.messageFormData.text) {
        return;
      }
      const object: MessageCreate = MessageFactory.createMessage({ chatId: this.chat.id, formData: this.messageFormData });
      set((_) => ({
        isLoadingHandle: true,
      }));
      const response: CommonResponse = await messageRepository.create(object);
      set((_) => ({
        isLoadingHandle: false,
      }));
      console.log('addMessage ', response);
    } catch (exception: unknown) {
      set((_) => ({
        isLoadingHandle: false,
      }));
      console.error((exception as ResponseException)?.message);
    }
  },
  async updateMessage(this: ChatStore): Promise<void> {
    try {
      if (!this.chat || !this.messageFormData.id || !this.messageFormData.text) {
        return;
      }
      const object: MessageUpdate = MessageFactory.createUpdateMessage({
        id: this.messageFormData.id,
        chatId: this.chat.id,
        formData: this.messageFormData,
      });
      set((_) => ({
        isLoadingHandle: true,
      }));
      const response: CommonResponse = await messageRepository.update(object);
      set((_) => ({
        isLoadingHandle: false,
      }));
      console.log('updateMessage ', response);
    } catch (exception: unknown) {
      set((_) => ({
        isLoadingHandle: false,
      }));
      console.error((exception as ResponseException)?.message);
    }
  },
  async removeMessage(this: ChatStore): Promise<void> {
    try {
      if (!this.chat || !this.messageFormData.id) {
        return;
      }
      set((_) => ({
        isLoadingHandle: true,
      }));
      const response: CommonResponse = await messageRepository.delete(this.messageFormData.id);
      set((_) => ({
        isLoadingHandle: false,
      }));
      console.log('removeMessage ', response);
    } catch (exception: unknown) {
      set((_) => ({
        isLoadingHandle: false,
      }));
      console.error((exception as ResponseException)?.message);
    }
  },
  selectMessage(this: ChatStore, id?: number | null): void {
    let message: Message | null | undefined = null;
    if (id) {
      message = this.messages.find((message: Message) => message.id === id);
    }
    set((_) => ({
      messageFormData: {
        id: id,
        text: message ? message.text : '',
      },
    }));
  },
  textMessage(this: ChatStore, text: string): void {
    set((_) => ({
      messageFormData: {
        text: text,
      },
    }));
  },
});

export default createActions;
