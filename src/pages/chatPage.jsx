import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/api';

const chatPage = () => {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');

  const loadMessages = () => api.get('/chat/messages').then(res => setMessages(res.data));
  const handleSend = async (e) => {
    e.preventDefault();
    await api.post('/chat/send', { text });
    setText('');
    loadMessages();
  };

  useEffect(() => { loadMessages(); }, []);

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="container mt-4">
        <h2>Chat</h2>
        <div className="border p-3 mb-3" style={{height: '400px', overflowY: 'auto'}}>
          {messages.map(m => (
            <div key={m.id} className="mb-2"><b>{m.sender}:</b> {m.text}</div>
          ))}
        </div>
        <form onSubmit={handleSend} className="d-flex">
          <input className="form-control" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type message..." />
          <button className="btn btn-primary ms-2">Send</button>
        </form>
      </div>
    </div>
  );
};
export default chatPage;