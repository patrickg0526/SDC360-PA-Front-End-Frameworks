import { useState } from 'react';

export default function App() {
  // What the user is typing in the input box
  const [message, setMessage] = useState('');
  // Text shown in the display field; starts as "Hello World"
  const [displayText, setDisplayText] = useState('Hello World');

  function handleDisplayMessage() {
    setDisplayText(message);
  }

  return (
    <div className="card">
      <p className="framework">React Message App</p>

      <label htmlFor="messageInput">Message to Display</label>
      <input
        id="messageInput"
        type="text"
        placeholder="Type a message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyUp={(e) => { if (e.key === 'Enter') handleDisplayMessage(); }}
      />

      <button onClick={handleDisplayMessage}>Display Message</button>

      <h2>{displayText}</h2>
    </div>
  );
}
