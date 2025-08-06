import React, { useEffect } from 'react';
import { useAppStore } from '../store';

// Simulated API functions
const fetchMailData = async () => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Simulate potential error (10% chance)
  if (Math.random() < 0.1) {
    throw new Error('Failed to fetch mail data');
  }
  
  // Return mock mail data
  return [
    {
      id: 1,
      subject: 'Welcome to Neant Demo',
      sender: 'demo@neant.dev',
      preview: 'This is a demonstration of Neant state management...',
      timestamp: new Date().toISOString(),
      isRead: false
    },
    {
      id: 2,
      subject: 'React State Management',
      sender: 'react@example.com',
      preview: 'Learn about modern React state management patterns...',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      isRead: true
    },
    {
      id: 3,
      subject: 'API Integration Guide',
      sender: 'api@tutorial.com',
      preview: 'Best practices for integrating APIs with React applications...',
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      isRead: false
    }
  ];
};

const fetchMessageData = async () => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Simulate potential error (5% chance)
  if (Math.random() < 0.05) {
    throw new Error('Failed to fetch message data');
  }
  
  // Return mock message data
  return [
    {
      id: 1,
      content: 'Hello! This is a message from the Neant demo.',
      author: 'System',
      timestamp: new Date().toISOString(),
      type: 'info'
    },
    {
      id: 2,
      content: 'Data fetching completed successfully using Neant store.',
      author: 'App',
      timestamp: new Date(Date.now() - 1800000).toISOString(),
      type: 'success'
    },
    {
      id: 3,
      content: 'This component demonstrates automatic reactivity.',
      author: 'Demo',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      type: 'info'
    }
  ];
};

const DataFetcherComponent = () => {
  const { 
    mailLoading, 
    messageLoading, 
    setMailLoading, 
    setMailData, 
    setMailError,
    setMessageLoading,
    setMessageData,
    setMessageError,
    addMailItem,
    addMessage
  } = useAppStore();

  // Function to fetch mail data
  const handleFetchMailData = async () => {
    try {
      setMailLoading(true);
      const data = await fetchMailData();
      setMailData(data);
    } catch (error) {
      setMailError(error.message);
    }
  };

  // Function to fetch message data
  const handleFetchMessageData = async () => {
    try {
      setMessageLoading(true);
      const data = await fetchMessageData();
      setMessageData(data);
    } catch (error) {
      setMessageError(error.message);
    }
  };

  // Function to add a new mail item
  const handleAddMailItem = () => {
    const newMail = {
      id: Date.now(),
      subject: `New Mail ${Date.now()}`,
      sender: 'user@example.com',
      preview: 'This is a dynamically added mail item...',
      timestamp: new Date().toISOString(),
      isRead: false
    };
    addMailItem(newMail);
  };

  // Function to add a new message
  const handleAddMessage = () => {
    const newMessage = {
      id: Date.now(),
      content: `New message added at ${new Date().toLocaleTimeString()}`,
      author: 'User',
      timestamp: new Date().toISOString(),
      type: 'user'
    };
    addMessage(newMessage);
  };

  // Auto-fetch data on component mount
  useEffect(() => {
    handleFetchMailData();
    handleFetchMessageData();
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Data Fetcher Controls</h2>
      <p style={styles.description}>
        This component demonstrates data fetching and state updates using Neant.
        Click the buttons below to trigger API calls and see real-time updates across all components.
      </p>
      
      <div style={styles.buttonGroup}>
        <button 
          onClick={handleFetchMailData} 
          disabled={mailLoading}
          style={{...styles.button, ...(mailLoading ? styles.buttonDisabled : {})}}
        >
          {mailLoading ? 'Fetching Mail...' : 'Refetch Mail Data'}
        </button>
        
        <button 
          onClick={handleFetchMessageData} 
          disabled={messageLoading}
          style={{...styles.button, ...(messageLoading ? styles.buttonDisabled : {})}}
        >
          {messageLoading ? 'Fetching Messages...' : 'Refetch Message Data'}
        </button>
      </div>
      
      <div style={styles.buttonGroup}>
        <button 
          onClick={handleAddMailItem}
          style={styles.button}
        >
          Add New Mail Item
        </button>
        
        <button 
          onClick={handleAddMessage}
          style={styles.button}
        >
          Add New Message
        </button>
      </div>
      
      <div style={styles.status}>
        <div style={styles.statusItem}>
          Mail Status: {mailLoading ? 'Loading...' : 'Ready'}
        </div>
        <div style={styles.statusItem}>
          Message Status: {messageLoading ? 'Loading...' : 'Ready'}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
    border: '1px solid #ccc',
    borderRadius: '8px',
    marginBottom: '20px',
    backgroundColor: '#fff'
  },
  title: {
    margin: '0 0 10px 0',
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#333'
  },
  description: {
    margin: '0 0 20px 0',
    color: '#666',
    lineHeight: '1.5'
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
    marginBottom: '15px',
    flexWrap: 'wrap'
  },
  button: {
    padding: '10px 16px',
    border: '1px solid #333',
    borderRadius: '4px',
    backgroundColor: '#fff',
    color: '#333',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s ease'
  },
  buttonDisabled: {
    backgroundColor: '#f5f5f5',
    color: '#999',
    cursor: 'not-allowed',
    border: '1px solid #ddd'
  },
  status: {
    display: 'flex',
    gap: '20px',
    fontSize: '12px',
    color: '#666'
  },
  statusItem: {
    padding: '5px 10px',
    backgroundColor: '#f8f8f8',
    borderRadius: '4px',
    border: '1px solid #eee'
  }
};

export default DataFetcherComponent; 