import React from 'react';
import { useAppStore } from './store';
import DataFetcherComponent from './components/DataFetcherComponent';
import MailDisplayComponent from './components/MailDisplayComponent';
import MessageDisplayComponent from './components/MessageDisplayComponent';

const App = () => {
  const { clearAllData } = useAppStore();

  return (
    <div style={styles.app}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.title}>🚀 Neant Data Sharing Example</h1>
          <p style={styles.subtitle}>
            Demonstrating React state management with <strong>Neant</strong> - 
            Direct mutations, direct destructuring, automatic fine-grained reactivity
          </p>
          <div style={styles.headerActions}>
            <button 
              onClick={clearAllData}
              style={styles.clearButton}
            >
              Clear All Data
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={styles.main}>
        {/* Key Features Section */}
        <section style={styles.featuresSection}>
          <h2 style={styles.sectionTitle}>✨ Key Features Demonstrated</h2>
          <div style={styles.featureGrid}>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>🔄</div>
              <h3 style={styles.featureTitle}>Direct Mutations</h3>
              <p style={styles.featureDescription}>
                Update state directly without returning new objects. Neant handles immutability automatically.
              </p>
            </div>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>📦</div>
              <h3 style={styles.featureTitle}>Direct Destructuring</h3>
              <p style={styles.featureDescription}>
                Components destructure state and actions directly from the hook - no prop drilling needed.
              </p>
            </div>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>⚡</div>
              <h3 style={styles.featureTitle}>Fine-grained Reactivity</h3>
              <p style={styles.featureDescription}>
                Components only re-render when their specific subscribed state changes.
              </p>
            </div>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>🧠</div>
              <h3 style={styles.featureTitle}>Zero Mental Overhead</h3>
              <p style={styles.featureDescription}>
                If you know React, you know Neant. No complex concepts to learn.
              </p>
            </div>
          </div>
        </section>

        {/* Data Fetcher Component */}
        <section style={styles.section}>
          <DataFetcherComponent />
        </section>

        {/* Display Components Grid */}
        <section style={styles.section}>
          <div style={styles.displayGrid}>
            <MailDisplayComponent />
            <MessageDisplayComponent />
          </div>
        </section>

        {/* Implementation Guide */}
        <section style={styles.guideSection}>
          <h2 style={styles.sectionTitle}>📋 Implementation Guide</h2>
          <div style={styles.guideContent}>
            <div style={styles.guideStep}>
              <div style={styles.stepNumber}>1</div>
              <div style={styles.stepContent}>
                <h3 style={styles.stepTitle}>Store Definition</h3>
                <p style={styles.stepDescription}>
                  In <code style={styles.code}>store.js</code>, we use <code style={styles.code}>createStore</code> to define a global store 
                  that holds shared data like <code style={styles.code}>mailData</code> and <code style={styles.code}>messageData</code>. 
                  This acts as a single source of truth.
                </p>
              </div>
            </div>
            
            <div style={styles.guideStep}>
              <div style={styles.stepNumber}>2</div>
              <div style={styles.stepContent}>
                <h3 style={styles.stepTitle}>Data Fetching & Updates</h3>
                <p style={styles.stepDescription}>
                  The <code style={styles.code}>DataFetcherComponent</code> initiates API calls and uses the 
                  <code style={styles.code}>setState</code> function to update the global store. 
                  This is how data is pushed into shared state.
                </p>
              </div>
            </div>
            
            <div style={styles.guideStep}>
              <div style={styles.stepNumber}>3</div>
              <div style={styles.stepContent}>
                <h3 style={styles.stepTitle}>Data Consumption</h3>
                <p style={styles.stepDescription}>
                  <code style={styles.code}>MailDisplayComponent</code> and <code style={styles.code}>MessageDisplayComponent</code> 
                  use the <code style={styles.code}>useAppStore</code> hook to access the latest data. 
                  No props needed - just direct access to shared state!
                </p>
              </div>
            </div>
            
            <div style={styles.guideStep}>
              <div style={styles.stepNumber}>4</div>
              <div style={styles.stepContent}>
                <h3 style={styles.stepTitle}>Reactive UI</h3>
                <p style={styles.stepDescription}>
                  When the <code style={styles.code}>setState</code> function updates the store, 
                  all components subscribed to changed state automatically re-render, 
                  ensuring your UI always reflects current data.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <p style={styles.footerText}>
            🎯 This demo showcases clean separation of concerns where data fetching logic 
            resides in dedicated components, and UI components simply consume state managed by Neant.
          </p>
          <p style={styles.footerText}>
            📚 Learn more about <a 
              href="https://www.npmjs.com/package/neant" 
              style={styles.link}
              target="_blank" 
              rel="noopener noreferrer"
            >
              Neant on npm
            </a>
          </p>
        </div>
      </footer>

      {/* Global Styles */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        * {
          box-sizing: border-box;
        }
        
        body {
          margin: 0;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
          background-color: #f8f9fa;
          line-height: 1.5;
        }
      `}</style>
    </div>
  );
};

const styles = {
  app: {
    minHeight: '100vh',
    backgroundColor: '#f8f9fa'
  },
  header: {
    backgroundColor: '#fff',
    borderBottom: '1px solid #e0e0e0',
    padding: '20px 0'
  },
  headerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px'
  },
  title: {
    margin: '0 0 10px 0',
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center'
  },
  subtitle: {
    margin: '0 0 20px 0',
    fontSize: '16px',
    color: '#666',
    textAlign: 'center',
    maxWidth: '600px',
    marginLeft: 'auto',
    marginRight: 'auto'
  },
  headerActions: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px'
  },
  clearButton: {
    padding: '8px 16px',
    border: '1px solid #dc2626',
    borderRadius: '4px',
    backgroundColor: '#fff',
    color: '#dc2626',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s ease'
  },
  main: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px'
  },
  featuresSection: {
    marginBottom: '40px'
  },
  sectionTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: '30px'
  },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '20px'
  },
  featureCard: {
    backgroundColor: '#fff',
    padding: '20px',
    borderRadius: '8px',
    border: '1px solid #e0e0e0',
    textAlign: 'center'
  },
  featureIcon: {
    fontSize: '32px',
    marginBottom: '10px'
  },
  featureTitle: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '8px'
  },
  featureDescription: {
    fontSize: '14px',
    color: '#666',
    lineHeight: '1.4',
    margin: '0'
  },
  section: {
    marginBottom: '30px'
  },
  displayGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
    gap: '20px'
  },
  guideSection: {
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '8px',
    border: '1px solid #e0e0e0',
    marginBottom: '30px'
  },
  guideContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  guideStep: {
    display: 'flex',
    gap: '15px',
    alignItems: 'flex-start'
  },
  stepNumber: {
    width: '32px',
    height: '32px',
    backgroundColor: '#333',
    color: '#fff',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    fontWeight: 'bold',
    flexShrink: 0
  },
  stepContent: {
    flex: 1
  },
  stepTitle: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '5px'
  },
  stepDescription: {
    fontSize: '14px',
    color: '#666',
    lineHeight: '1.5',
    margin: '0'
  },
  code: {
    backgroundColor: '#f1f3f4',
    padding: '2px 4px',
    borderRadius: '3px',
    fontSize: '13px',
    fontFamily: 'monospace',
    color: '#333',
    border: '1px solid #e0e0e0'
  },
  footer: {
    backgroundColor: '#fff',
    borderTop: '1px solid #e0e0e0',
    padding: '20px 0'
  },
  footerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    textAlign: 'center'
  },
  footerText: {
    margin: '0 0 10px 0',
    fontSize: '14px',
    color: '#666'
  },
  link: {
    color: '#333',
    textDecoration: 'underline'
  }
};

export default App; 