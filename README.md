 # 🚀 Neant Data Sharing Example in React

A comprehensive demonstration of React state management using [Neant](https://www.npmjs.com/package/neant) - showcasing direct mutations, direct destructuring, and automatic fine-grained reactivity.

## 📋 Overview

This project demonstrates how to share and display data fetched from backend APIs across UI components using Neant. The example is designed for engineers to easily understand and implement clean state management patterns.

## ✨ Key Features Demonstrated

- **🔄 Direct Mutations**: Update state directly without returning new objects - Neant handles immutability
- **📦 Direct Destructuring**: Components destructure state and actions directly from hooks - no prop drilling
- **⚡ Fine-grained Reactivity**: Components only re-render when their specific subscribed state changes
- **🧠 Zero Mental Overhead**: If you know React, you know Neant - no complex concepts to learn

## 🏗️ Architecture

### Store Definition (`src/store.js`)
- Uses `createStore` to define a global store
- Holds shared data (`mailData`, `messageData`) as single source of truth
- Includes loading states, error handling, and timestamps

### Data Fetching (`src/components/DataFetcherComponent.jsx`)
- Initiates simulated API calls
- Uses `setState` function to update the global store
- Demonstrates both sync and async state updates

### Data Consumption
- **`MailDisplayComponent.jsx`**: Displays mail data with rich UI
- **`MessageDisplayComponent.jsx`**: Shows messages with type-based styling
- Both use `useAppStore` hook for direct state access
- No props needed - components automatically subscribe to relevant state changes

### Reactive UI
- Any `setState` update automatically triggers re-renders in subscribed components
- UI always reflects the most current data
- Fine-grained subscriptions prevent unnecessary re-renders

## 🚦 Getting Started

### Prerequisites
- Node.js 16+ 
- pnpm (recommended) or npm

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The application will be available at `http://localhost:3000`

## 🎯 Usage

1. **Automatic Data Loading**: When the app loads, it automatically fetches mail and message data
2. **Manual Refresh**: Use the "Refetch" buttons to simulate new API calls
3. **Add New Items**: Add new mail items or messages to see real-time updates
4. **Clear Data**: Use the "Clear All Data" button to reset the store
5. **Observe Reactivity**: Notice how components update automatically when data changes

## 📁 Project Structure

```
src/
├── store.js                           # Neant store definition
├── components/
│   ├── DataFetcherComponent.jsx       # API simulation & controls
│   ├── MailDisplayComponent.jsx       # Mail data display
│   └── MessageDisplayComponent.jsx    # Message data display
├── App.jsx                            # Main application component
└── main.jsx                           # React entry point
```

## 💡 Implementation Highlights

### 1. Store Setup
```javascript
import { createStore } from 'neant';

export const { useAppStore, setState } = createStore((setState) => ({
  mailData: [],
  mailLoading: false,
  
  setMailData: (data) => setState(draft => {
    draft.mailData = data;
    draft.mailLoading = false;
  }),
  
  addMailItem: (item) => setState(draft => {
    draft.mailData.push(item);
  })
}));
```

### 2. Component Usage
```javascript
const MailComponent = () => {
  // Direct destructuring - automatic subscription
  const { mailData, mailLoading, addMailItem } = useAppStore();
  
  return (
    <div>
      {mailLoading ? 'Loading...' : `${mailData.length} items`}
      <button onClick={() => addMailItem(newItem)}>Add Item</button>
    </div>
  );
};
```

### 3. Async Operations
```javascript
const fetchData = async () => {
  setState(draft => { draft.loading = true });
  
  try {
    const data = await apiCall();
    setState(draft => {
      draft.data = data;
      draft.loading = false;
    });
  } catch (error) {
    setState(draft => { 
      draft.error = error.message;
      draft.loading = false;
    });
  }
};
```

## 🔍 Benefits

### Clean Separation of Concerns
- **Data Layer**: Store manages all shared state
- **Logic Layer**: Components handle business logic
- **UI Layer**: Components focus on presentation

### Simplified Component Trees
- No prop drilling required
- Components access state directly via hooks
- Reduced boilerplate and complexity

### Predictable State Updates
- Direct mutations with automatic immutability
- Clear action definitions
- Easy debugging and testing

### Performance Optimized
- Fine-grained reactivity prevents unnecessary renders
- Only components using changed state re-render
- Automatic subscription management

## 🚀 Next Steps

To integrate this pattern into your own projects:

1. **Install Neant**: `npm install neant`
2. **Define Your Store**: Create stores for different domains
3. **Replace Props with Hooks**: Convert prop-based components to use direct store access
4. **Add Async Logic**: Implement API integration patterns shown in the example

## 📚 Learn More

- [Neant npm package](https://www.npmjs.com/package/neant)
- [React Hooks Documentation](https://reactjs.org/docs/hooks-intro.html)
- [State Management Patterns](https://reactjs.org/docs/state-and-lifecycle.html)

## 🤝 Contributing

Feel free to submit issues, fork the repository, and create pull requests for any improvements.

## 📄 License

MIT License - feel free to use this code in your own projects!

---

**Direct mutations, direct destructuring, zero mental overhead - That's Neant!** 🎉