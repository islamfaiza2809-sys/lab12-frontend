import React, { useState } from 'react';
import './App.css';

function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const submitForm = async (e) => {
    e.preventDefault();

    const response = await fetch(
      'https://YOUR-BACKEND.onrender.com/items',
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
    <div className="container">
      <h1>Lab 12 – Full Stack App</h1>

      <form onSubmit={submitForm}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">Save Data</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default App;

