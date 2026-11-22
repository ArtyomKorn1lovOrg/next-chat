interface ChatStoreActions {
  selectChat: (chatId: number) => void;
  findMessages: (refresh: boolean) => Promise<void>;
  addMessage: () => Promise<void>;
  updateMessage: () => Promise<void>;
  removeMessage: () => Promise<void>;
  selectMessage: (id?: number | null) => void;
  textMessage: (text: string) => void;
}

export default ChatStoreActions;
