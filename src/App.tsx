import React from 'react';
import MyButton from './MyButton'; // Import our custom button

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Hello React + TypeScript!</h1>

      {/* First button (enabled) */}
      <MyButton title="Click Me" />

      {/* Second button (disabled) */}
      <MyButton title="Disabled Button" disabled={true} />

      {/* Example link */}
      <p>
        Learn more about React here:{' '}
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          React Official Docs
        </a>
      </p>
    </div>
  );
}

export default App;
