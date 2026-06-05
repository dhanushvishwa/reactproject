
import React from "react";
import { Phone, Video } from "lucide-react";

export default function Calls() {
 
 const calls = [
    {
      id: 1,
      name: "Amma ❤️",
      type: "voice",
      time: "Today, 10:30 AM",
    },
    {
      id: 2,
      name: "ramar bro Designer",
      type: "video",
      time: "Today, 9:15 AM",
    },
    {
      id: 3,
      name: "alone papa",
      type: "voice",
      time: "Yesterday, 8:45 PM",
    },
    {
      id: 4,
      name: "alone papa",
      type: "video",
      time: "Yesterday, 8:46 PM",
    },
    {
      id: 5,
      name: "alone papa",
      type: "video",
      time: "Yesterday, 8:47 PM",
    },
    {
      id: 3,
      name: "alone papa",
      type: "voice",
      time: "Yesterday, 8:45 PM",
    },
    {
      id: 3,
      name: "alone papa",
      type: "voice",
      time: "Yesterday, 8:45 PM",
    },
    {
      id: 3,
      name: "alone papa",
      type: "voice",
      time: "Yesterday, 8:45 PM",
    },
    {
      id: 3,
      name: "alone papa",
      type: "voice",
      time: "Yesterday, 8:45 PM",
    },
    {
      id: 5,
      name: "alone papa",
      type: "video",
      time: "Yesterday, 8:47 PM",
    },
    {
      id: 5,
      name: "alone papa",
      type: "video",
      time: "Yesterday, 8:47 PM",
    },
    {
      id: 5,
      name: "alone papa",
      type: "video",
      time: "Yesterday, 8:47 PM",
    },
    {
      id: 5,
      name: "alone papa",
      type: "video",
      time: "Yesterday, 8:47 PM",
    },

    
  ];

  return (
    <div>
      <div
        style={{
          background: "#008069",
          color: "#fff",
          padding: "15px",
          fontSize: "20px",
          fontWeight: "bold",
        }}
      >
        Calls
      </div>

      {calls.map((call) => (
        <div
          key={call.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "15px",
            borderBottom: "1px solid #eee",
          }}
        >
          <div>
            <h4 style={{ margin: 0 }}>{call.name}</h4>
            <p style={{ margin: "5px 0", color: "#666" }}>
              {call.time}
            </p>
          </div>

          {call.type === "voice" ? (
            <Phone color="#008069" />
          ) : (
            <Video color="#008069" />
          )}
        </div>
      ))}
    </div>
  );
}