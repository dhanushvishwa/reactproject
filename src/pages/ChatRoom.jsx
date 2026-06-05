import React, { useState } from 'react';
import { Send, Edit2, Trash2 } from 'lucide-react';
import { headerStyle, contentArea } from '../styles';

export default function ChatRoom() {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hi How Are You?' },
    { id: 2, text: 'I am fine, how are you?' }
  ]);
  const [inputText, setInputText] = useState('');
  const [editId, setEditId] = useState(null);

  const handleSendMessage = () => {
    if (inputText.trim() === '') return;

    if (editId !== null) {
      setMessages(messages.map(msg => 
        msg.id === editId ? { ...msg, text: inputText } : msg
      ));
      setEditId(null);
    } else {
      const newMessage = {
        id: messages.length + 1,
        text: inputText
      };
      setMessages([...messages, newMessage]);
    }
    setInputText('');
  };

  const handleDeleteMessage = (id) => {
    setMessages(messages.filter(msg => msg.id !== id));
  };

  const handleEditMessage = (id, text) => {
    setInputText(text);
    setEditId(id);
  };

  return (
    <div>
      <div style={headerStyle}>Chat Room</div>
      <div style={{ ...contentArea, display: 'flex', flexDirection: 'column', height: '70vh' }}>
        <div style={{ flex: 1, overflowY: 'auto', padding: '10px' }}>
          {messages.map(msg => (
            <div key={msg.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', background: '#e9edef', marginBottom: '10px', borderRadius: '5px' }}>
              <span>{msg.text}</span>
              <div>
                <button onClick={() => handleEditMessage(msg.id, msg.text)} style={{ background: 'none', border: 'none', cursor: 'pointer', marginRight: '5px' }}>
                  <Edit2 size={16} color="#008069" />
                </button>
                <button onClick={() => handleDeleteMessage(msg.id)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                  <Trash2 size={16} color="#ef4444" />
                </button>
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding: '10px', display: 'flex', borderTop: '1px solid #ccc' }}>
          <input 
            type="text" 
            value={inputText} 
            onChange={(e) => setInputText(e.target.value)} 
            placeholder="Type a message..." 
            style={{ flex: 1, padding: '10px', borderRadius: '20px', border: '1px solid #ccc', outline: 'none' }} 
          />
          <button onClick={handleSendMessage} style={{ background: '#008069', color: '#fff', border: 'none', borderRadius: '50%', width: '40px', height: '40px', marginLeft: '10px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}