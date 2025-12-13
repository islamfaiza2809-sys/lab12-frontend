import React, { useState } from 'react';
import './App.css';

function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const submitForm = async (e) => {
    e.preventDefault();

    const response = await fetch(
      `${process.env.REACT_APP_API_URL}/items`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email })
      }
    );

    const data = await response.json();
    setMessage(data.message);

    setName('');
    setEmail('');
  };

  return (
    <div className="page">
      <div className="card">
        <h1>Lab 12 React App</h1>

        <form onSubmit={submitForm}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit">Save Data</button>
        </form>

        {message && <div className="success">{message}</div>}
      </div>
    </div>
  );
}

export default App;
