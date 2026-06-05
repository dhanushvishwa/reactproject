import React from "react";
import { Users, Plus } from "lucide-react";

export default function Communities() {
  const communities = [
    {
      id: 1,
      name: "React Tamil Group",
      members: "1.2K Members",
      lastMessage: "New React Workshop this Sunday 🚀",
    },
    {
      id: 2,
      name: "UI/UX Designers",
      members: "850 Members",
      lastMessage: "Figma Design Challenge Started 🎨",
    },
    {
      id: 3,
      name: "Python Developers",
      members: "2.5K Members",
      lastMessage: "Django Project Discussion Today 🐍",
    },
  ];

  return (
    <div>
      {/* Header */}
      <div
        style={{
          background: "#008069",
          color: "#fff",
          padding: "15px",
          fontSize: "20px",
          fontWeight: "bold",
        }}
      >
        Communities
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "15px",
          borderBottom: "1px solid #ddd",
          background: "#fff",
        }}
      >
        <div
          style={{
            width: "55px",
            height: "55px",
            borderRadius: "15px",
            background: "#e8f5e9",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Plus size={28} color="#008069" />
        </div>

        <div style={{ marginLeft: "15px" }}>
          <h3>Create Community</h3>
        </div>
      </div>

      
      {communities.map((community) => (
        <div
          key={community.id}
          style={{
            display: "flex",
            alignItems: "center",
            padding: "15px",
            borderBottom: "1px solid #eee",
            background: "#fff",
          }}
        >
          <div
            style={{
              width: "55px",
              height: "55px",
              borderRadius: "15px",
              background: "#d9fdd3",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Users size={28} color="#008069" />
          </div>

          <div style={{ marginLeft: "15px" }}>
            <h3 style={{ margin: 0 }}>{community.name}</h3>
            <p style={{ margin: "5px 0", color: "#666" }}>
              {community.members}
            </p>
            <p style={{ margin: 0, color: "#888", fontSize: "13px" }}>
              {community.lastMessage}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}