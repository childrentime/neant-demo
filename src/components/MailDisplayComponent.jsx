import React from 'react';
import { useAppStore } from '../store';

const MailDisplayComponent = () => {
  // Direct destructuring from Neant store - automatic fine-grained subscription
  const { 
    mailData, 
    mailLoading, 
    mailError, 
    lastMailUpdate 
  } = useAppStore();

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

  if (mailLoading) {
    return (
      <div style={styles.container}>
        <h2 style={styles.title}>📧 Mail Display</h2>
        <div style={styles.loading}>
          <div style={styles.loadingSpinner}></div>
          <span>Loading mail data...</span>
        </div>
      </div>
    );
  }

  if (mailError) {
    return (
      <div style={styles.container}>
        <h2 style={styles.title}>📧 Mail Display</h2>
        <div style={styles.error}>
          <span style={styles.errorIcon}>⚠️</span>
          <div>
            <div style={styles.errorTitle}>Error loading mail</div>
            <div style={styles.errorMessage}>{mailError}</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>📧 Mail Display</h2>
        <div style={styles.stats}>
          <span style={styles.statItem}>
            Total: {mailData.length}
          </span>
          <span style={styles.statItem}>
            Unread: {mailData.filter(mail => !mail.isRead).length}
          </span>
          {lastMailUpdate && (
            <span style={styles.statItem}>
              Last update: {formatTimestamp(lastMailUpdate)}
            </span>
          )}
        </div>
      </div>
      
      <p style={styles.description}>
        This component automatically updates when mail data changes in the Neant store.
        No props needed - just direct access to shared state!
      </p>

      {mailData.length === 0 ? (
        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>📭</div>
          <div style={styles.emptyTitle}>No mail items</div>
          <div style={styles.emptyMessage}>Use the controls above to fetch mail data</div>
        </div>
      ) : (
        <div style={styles.mailList}>
          {mailData.map((mail) => (
            <div 
              key={mail.id} 
              style={{
                ...styles.mailItem,
                ...(mail.isRead ? styles.mailItemRead : styles.mailItemUnread)
              }}
            >
              <div style={styles.mailHeader}>
                <div style={styles.mailSubject}>
                  {!mail.isRead && <span style={styles.unreadIndicator}>●</span>}
                  {mail.subject}
                </div>
                <div style={styles.mailTime}>
                  {getTimeAgo(mail.timestamp)}
                </div>
              </div>
              
              <div style={styles.mailSender}>
                From: {mail.sender}
              </div>
              
              <div style={styles.mailPreview}>
                {mail.preview}
              </div>
              
              <div style={styles.mailFooter}>
                <span style={styles.mailId}>ID: {mail.id}</span>
                <span style={styles.mailStatus}>
                  {mail.isRead ? 'Read' : 'Unread'}
                </span>
              </div>
            </div>
          ))}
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
  mailList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  mailItem: {
    padding: '16px',
    borderRadius: '6px',
    border: '1px solid #e0e0e0',
    transition: 'all 0.2s ease'
  },
  mailItemUnread: {
    backgroundColor: '#fafafa',
    borderLeft: '3px solid #333',
    borderRight: '1px solid #e0e0e0',
    borderTop: '1px solid #e0e0e0',
    borderBottom: '1px solid #e0e0e0'
  },
  mailItemRead: {
    backgroundColor: '#fff',
    opacity: '0.8'
  },
  mailHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '8px',
    gap: '10px'
  },
  mailSubject: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  unreadIndicator: {
    color: '#333',
    fontSize: '8px'
  },
  mailTime: {
    fontSize: '12px',
    color: '#999',
    whiteSpace: 'nowrap'
  },
  mailSender: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '8px'
  },
  mailPreview: {
    fontSize: '14px',
    color: '#555',
    lineHeight: '1.4',
    marginBottom: '10px'
  },
  mailFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '12px',
    color: '#999'
  },
  mailId: {
    fontFamily: 'monospace'
  },
  mailStatus: {
    padding: '2px 6px',
    backgroundColor: '#f0f0f0',
    borderRadius: '3px'
  }
};

export default MailDisplayComponent; 