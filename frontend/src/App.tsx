import React, { useState, useEffect } from 'react';

interface MessageResponse {
  message: string;
}

function App() {
  const [message, setMessage] = useState<string>('Loading...');

  useEffect(() => {
    // For local testing, use 'http://localhost:8000/api/message'
    // Update to Azure backend URL after deploy, e.g., 'https://my-fastapi-backend.azurewebsites.net/api/message'
    fetch(process.env.REACT_APP_BACKEND_URL ? `${process.env.REACT_APP_BACKEND_URL}/api/message` : '/api/message')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json() as Promise<MessageResponse>;
      })
      .then(data => setMessage(data.message))
      .catch(error => setMessage('Error connecting to backend: ' + error.message));
  }, []);

  return (
    <div className="App">
      <h1>Hello World</h1>
      <p>Backend says: {message}</p>
    </div>
  );
}

export default App;