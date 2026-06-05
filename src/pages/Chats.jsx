import React from 'react';
import { CheckCheck, User } from 'lucide-react';
import { headerStyle, contentArea, itemStyle, avatarStyle, badgeStyle } from '../styles';

import { useState } from "react";
import { Link } from "react-router-dom";
 function Chats() {
  const dummyChats = [
  { id: 1, name: "Ramesh machan", msg: "Machan happy ah irukkiya?", time: "11:45 AM", unread: 2 },
  { id: 2, name: "React code99 Group", msg: "Suresh: Router version 6 use pannunga...", time: "10:30 AM", unread: 0 },
  { id: 3, name: "Amma ❤️", msg: "Saptiya pa?", time: "9:15 AM", unread: 1 },
  { id: 4, name: "Ramar bro Designer", msg: "Figma file send panniruken da", time: "Yesterday", unread: 0 },
  { id: 5, name: "nirmal bro", msg: "Bug report share pannunga", time: "Yesterday", unread: 3 },
  { id: 6, name: "arun Frnd", msg: "Party plan ready ah?", time: "8:00 PM", unread: 0 },
  { id: 7, name: "Boss", msg: "Meeting 3 PM ku confirm", time: "Today", unread: 1 },
  { id: 8, name: "Priya", msg: "Movie tickets book pannitiya?", time: "11:00 AM", unread: 0 },
  { id: 9, name: "Arun", msg: "Bike service mudinchu", time: "Yesterday", unread: 0 },
  { id: 10, name: "Team Standup", msg: "Daily update share pannunga", time: "9:00 AM", unread: 2 },
  { id: 11, name: "Br0 👨‍👩‍👧", msg: "Bill pay pannitiya?", time: "Morning", unread: 0 },
  { id: 12, name: "React Devs", msg: "Hooks use panna easy da", time: "Yesterday", unread: 5 },
  { id: 13, name: "Sister 💕", msg: "Exam epdi pochu?", time: "Last night", unread: 0 },
  { id: 14, name: "Trainer", msg: "Workout schedule update panniruken", time: "Yesterday", unread: 1 },
  { id: 15, name: "Ganesh", msg: "Cricket match ku varuviya?", time: "Today", unread: 0 },
  { id: 16, name: "UI Team", msg: "Design review pending", time: "Yesterday", unread: 2 },
  { id: 17, name: "College Group", msg: "Tour plan discuss pannalama?", time: "Yesterday", unread: 0 },
  { id: 18, name: "Meena", msg: "Happy Birthday 🎉", time: "Today", unread: 0 },
  { id: 19, name: "Project Manager", msg: "Deadline extend panna mudiyadhu", time: "Yesterday", unread: 1 },
  { id: 20, name: "Vishwa", msg: "React clone app ready da", time: "Today", unread: 0 },
];

const addChat = () => {
    const name = prompt("Enter Name");

    if (!name) return;

    setChats([
      ...chats,
      {
        id: Date.now(),
        name,
        message: "New Chat",
      },
    ]);
  };

    const deleteChat = (id) => {
    setChats(chats.filter((chat) => chat.id !== id));
  };

  const updateChat = (id) => {
    const name = prompt("Update Name");

    if (!name) return;

    setChats(
      chats.map((chat) =>
        chat.id === id ? { ...chat, name } : chat
      )
    );
  };



  return (
    <div>
      <div style={headerStyle}>WhatsApp Lite</div>
      <div style={contentArea}>
        {dummyChats.map(chat => (
          <div key={chat.id} style={itemStyle}>
            <div style={avatarStyle}><User size={20} color="#666" /></div>
            <Link
            to={`/chat/${chat.id}`}
            style={{ textDecoration: "none" }}
          >
            <h3>{chat.name}</h3>
            <p>{chat.message}</p>
          </Link>

            <div style={{ flex: 1, marginLeft: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                <span>{chat.name}</span>
                <span style={{ fontSize: '12px', color: '#666', fontWeight: 'normal' }}>{chat.time}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#666', fontSize: '14px', marginTop: '4px' }}>
                <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', maxWidth: '200px' }}>
                  {chat.unread === 0 && <CheckCheck size={16} color="#53bdeb" style={{ marginRight: '4px', verticalAlign: 'middle' }} />}
                  {chat.msg}
                </span>
                {chat.unread > 0 && <span style={badgeStyle}>{chat.unread}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Chats;