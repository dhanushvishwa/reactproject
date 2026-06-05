import React from 'react';
import { CircleDot } from 'lucide-react';
import { headerStyle, contentArea, itemStyle, avatarStyle } from '../styles';



export default function Status() {
  const statuses = [
    {
      id: 1,
      name: "Ramesh machan",
      time: "10 minutes ago",
    },
    {
      id: 2,
      name: "Amma ❤️",
      time: "25 minutes ago",
    },
    {
      id: 3,
      name: "Ramar bro Designer",
      time: "1 hour ago",
    },
    {
      id: 4,
      name: "Alone papa",
      time: "2 hours ago",
    },
     {
      id: 5,
      name: "Dhanush bro",
      time: "1 hours ago",
    },
     {
      id: 6,
      name: "lakshman bro",
      time: "4 hours ago",
    },
     {
      id: 7,
      name: "nirmal bro",
      time: "7 hours ago",
    },
     {
      id: 8,
      name: "malini vijay",
      time: "5 hours ago",
    },

  ];

  return (
    <div>
      <div style={headerStyle}>Updates</div>

      <div style={contentArea}>
        <h3 style={{ fontSize: "16px", color: "#008069" }}>
          My Status
        </h3>

        <div style={itemStyle}>
          <div
            style={{
              ...avatarStyle,
              border: "2px dashed #008069",
            }}
          >
            +
          </div>

          <div style={{ marginLeft: "12px" }}>
            <div style={{ fontWeight: "bold" }}>
              Add to my status
            </div>
            <div style={{ fontSize: "13px", color: "#666" }}>
              Tap to add status update
            </div>
          </div>
        </div>

        <h3
          style={{
            fontSize: "14px",
            color: "#666",
            marginTop: "20px",
          }}
        >
          Recent Updates
        </h3>

        {statuses.map((status) => (
          <div key={status.id} style={itemStyle}>
            <div
              style={{
                ...avatarStyle,
                border: "3px solid #25D366",
              }}
            >
              <CircleDot size={20} />
            </div>

            <div style={{ marginLeft: "12px" }}>
              <div style={{ fontWeight: "bold" }}>
                {status.name}
              </div>

              <div
                style={{
                  fontSize: "13px",
                  color: "#666",
                }}
              >
                {status.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}