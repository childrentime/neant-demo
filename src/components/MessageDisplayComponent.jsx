import React from 'react';
import { useAppStore } from '../store';

const MessageDisplayComponent = () => {
  // Direct destructuring from Neant store - automatic fine-grained subscription
  const { 
    messageData, 
    messageLoading, 
    messageError, 
    lastMessageUpdate 
  } = useAppStore();
  console.log('messageData', messageData);

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return 'Never';
    return new Date(timestamp).toLocaleString();
  };

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now - time) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const getMessageTypeStyles = (type) => {
    const baseStyles = {
      padding: '3px 8px',
      borderRadius: '12px',
      fontSize: '11px',
      fontWeight: 'bold',
      textTransform: 'uppercase'
    };

    switch (type) {
      case 'success':
        return {
          ...baseStyles,
          backgroundColor: '#e6fffa',
          color: '#047857',
          border: '1px solid #a7f3d0'
        };
      case 'error':
        return {
          ...baseStyles,
          backgroundColor: '#fef2f2',
          color: '#dc2626',
          border: '1px solid #fecaca'
        };
      case 'warning':
        return {
          ...baseStyles,
          backgroundColor: '#fffbeb',
          color: '#d97706',
          border: '1px solid #fed7aa'
        };
      case 'user':
        return {
          ...baseStyles,
          backgroundColor: '#f3f4f6',
          color: '#374151',
          border: '1px solid #d1d5db'
        };
      default: // info
        return {
          ...baseStyles,
          backgroundColor: '#eff6ff',
          color: '#1d4ed8',
          border: '1px solid #bfdbfe'
        };
    }
  };

  if (messageLoading) {
    return (
      <div style={styles.container}>
        <h2 style={styles.title}>💬 Message Display</h2>
        <div style={styles.loading}>
          <div style={styles.loadingSpinner}></div>
          <span>Loading messages...</span>
        </div>
      </div>
    );
  }

  if (messageError) {
    return (
      <div style={styles.container}>
        <h2 style={styles.title}>💬 Message Display</h2>
        <div style={styles.error}>
          <span style={styles.errorIcon}>⚠️</span>
          <div>
            <div style={styles.errorTitle}>Error loading messages</div>
            <div style={styles.errorMessage}>{messageError}</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>💬 Message Display</h2>
        <div style={styles.stats}>
          <span style={styles.statItem}>
            Total: {messageData.length}
          </span>
          <span style={styles.statItem}>
            Types: {[...new Set(messageData.map(m => m.type))].length}
          </span>
          {lastMessageUpdate && (
            <span style={styles.statItem}>
              Last update: {formatTimestamp(lastMessageUpdate)}
            </span>
          )}
        </div>
      </div>
      
      <p style={styles.description}>
        This component reacts to message data changes in real-time.
        Components only re-render when their subscribed state changes!
      </p>

      {messageData.length === 0 ? (
        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>💭</div>
          <div style={styles.emptyTitle}>No messages</div>
          <div style={styles.emptyMessage}>Use the controls above to fetch message data</div>
        </div>
      ) : (
        <div style={styles.messageList}>
          {[...messageData]
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
            .map((message) => (
            <div key={message.id} style={styles.messageItem}>
              <div style={styles.messageHeader}>
                <div style={styles.messageAuthor}>
                  {message.author}
                </div>
                <div style={styles.messageHeaderRight}>
                  <span style={getMessageTypeStyles(message.type)}>
                    {message.type}
                  </span>
                  <div style={styles.messageTime}>
                    {getTimeAgo(message.timestamp)}
                  </div>
                </div>
              </div>
              
              <div style={styles.messageContent}>
                {message.content}
              </div>
              
              <div style={styles.messageFooter}>
                <span style={styles.messageId}>ID: {message.id}</span>
                <span style={styles.messageTimestamp}>
                  {formatTimestamp(message.timestamp)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {messageData.length > 0 && (
        <div style={styles.summary}>
          <div style={styles.summaryTitle}>Message Summary</div>
          <div style={styles.summaryStats}>
            {Object.entries(
              messageData.reduce((acc, msg) => {
                acc[msg.type] = (acc[msg.type] || 0) + 1;
                return acc;
              }, {})
            ).map(([type, count]) => (
              <span key={type} style={styles.summaryItem}>
                <span style={getMessageTypeStyles(type)}>{type}</span>
                <span style={styles.summaryCount}>{count}</span>
              </span>
            ))}
          </div>
        </div>
      )}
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
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '10px',
    flexWrap: 'wrap',
    gap: '10px'
  },
  title: {
    margin: '0',
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#333'
  },
  stats: {
    display: 'flex',
    gap: '15px',
    fontSize: '12px',
    color: '#666',
    flexWrap: 'wrap'
  },
  statItem: {
    padding: '4px 8px',
    backgroundColor: '#f8f8f8',
    borderRadius: '4px',
    border: '1px solid #eee'
  },
  description: {
    margin: '0 0 20px 0',
    color: '#666',
    lineHeight: '1.5',
    fontSize: '14px'
  },
  loading: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '20px',
    color: '#666'
  },
  loadingSpinner: {
    width: '16px',
    height: '16px',
    border: '2px solid #eee',
    borderTop: '2px solid #333',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite'
  },
  error: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    padding: '15px',
    backgroundColor: '#fff5f5',
    border: '1px solid #fed7d7',
    borderRadius: '4px',
    color: '#c53030'
  },
  errorIcon: {
    fontSize: '18px'
  },
  errorTitle: {
    fontWeight: 'bold',
    marginBottom: '4px'
  },
  errorMessage: {
    fontSize: '14px'
  },
  emptyState: {
    textAlign: 'center',
    padding: '40px 20px',
    color: '#999'
  },
  emptyIcon: {
    fontSize: '48px',
    marginBottom: '10px'
  },
  emptyTitle: {
    fontSize: '16px',
    fontWeight: 'bold',
    marginBottom: '5px'
  },
  emptyMessage: {
    fontSize: '14px'
  },
  messageList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '20px'
  },
  messageItem: {
    padding: '16px',
    backgroundColor: '#fafafa',
    borderRadius: '6px',
    border: '1px solid #e0e0e0'
  },
  messageHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px',
    gap: '10px'
  },
  messageAuthor: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#333'
  },
  messageHeaderRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  messageTime: {
    fontSize: '12px',
    color: '#999',
    whiteSpace: 'nowrap'
  },
  messageContent: {
    fontSize: '14px',
    color: '#555',
    lineHeight: '1.5',
    marginBottom: '10px'
  },
  messageFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '12px',
    color: '#999'
  },
  messageId: {
    fontFamily: 'monospace'
  },
  messageTimestamp: {
    fontSize: '11px'
  },
  summary: {
    padding: '15px',
    backgroundColor: '#f8f9fa',
    borderRadius: '6px',
    border: '1px solid #e9ecef'
  },
  summaryTitle: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '10px'
  },
  summaryStats: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap'
  },
  summaryItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  summaryCount: {
    fontSize: '12px',
    color: '#666',
    fontWeight: 'bold'
  }
};

export default MessageDisplayComponent; 