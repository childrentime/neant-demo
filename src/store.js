import { createStore } from 'neant';

// Create the global store for shared data
export const { useAppStore, setState, getState } = createStore((setState) => ({
  // State for mail data
  mailData: [],
  mailLoading: false,
  mailError: null,
  
  // State for message data
  messageData: [],
  messageLoading: false,
  messageError: null,
  
  // Last update timestamps
  lastMailUpdate: null,
  lastMessageUpdate: null,
  
  // Actions for mail data
  setMailLoading: (loading) => setState(draft => {
    draft.mailLoading = loading;
  }),
  
  setMailData: (data) => setState(draft => {
    draft.mailData = data;
    draft.mailLoading = false;
    draft.mailError = null;
    draft.lastMailUpdate = new Date().toISOString();
  }),
  
  setMailError: (error) => setState(draft => {
    draft.mailError = error;
    draft.mailLoading = false;
  }),
  
  addMailItem: (mailItem) => setState(draft => {
    draft.mailData.push(mailItem);
    draft.lastMailUpdate = new Date().toISOString();
  }),
  
  // Actions for message data
  setMessageLoading: (loading) => setState(draft => {
    draft.messageLoading = loading;
  }),
  
  setMessageData: (data) => setState(draft => {
    draft.messageData = data;
    draft.messageLoading = false;
    draft.messageError = null;
    draft.lastMessageUpdate = new Date().toISOString();
  }),
  
  setMessageError: (error) => setState(draft => {
    draft.messageError = error;
    draft.messageLoading = false;
  }),
  
  addMessage: (message) => setState(draft => {
    draft.messageData.push(message);
    draft.lastMessageUpdate = new Date().toISOString();
  }),
  
  // Clear all data
  clearAllData: () => setState(draft => {
    draft.mailData = [];
    draft.messageData = [];
    draft.mailError = null;
    draft.messageError = null;
    draft.lastMailUpdate = null;
    draft.lastMessageUpdate = null;
  })
})); 