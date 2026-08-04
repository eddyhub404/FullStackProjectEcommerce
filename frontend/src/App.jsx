import { useState, useEffect } from 'react'


function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api')
      .then(response => response.json())
      .then(data => setMessage(data.content))
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  return (
    <div>
      <h1>Welcome to the React Frontend!</h1>
      {message ? <p>{message}</p> : <p>Loading message...</p>}
    </div>
  );
}

export default App;