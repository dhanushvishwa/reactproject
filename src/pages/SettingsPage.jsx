import React from "react";
import vishwaprofile from "../assets/vishwaprofile.jpeg";

export default function SettingsPage() {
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
        Settings
      </div>

      <div style={{ padding: "20px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              width: "70px",
              height: "70px",
              borderRadius: "50%",
              background: "#ddd",
              backgroundImage: `url(${vishwaprofile})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          ></div>

          <div style={{ marginLeft: "15px" }}>
            <h3>Vishwa</h3>
            <p>Hey there! I am using WhatsApp Lite.</p>
          </div>
        </div>

        <div style={{ padding: "15px 0" }}>👤 Account</div>
        <div style={{ padding: "15px 0" }}>🔒 Privacy</div>
        <div style={{ padding: "15px 0" }}>💬 Chats</div>
        <div style={{ padding: "15px 0" }}>🔔 Notifications</div>
        <div style={{ padding: "15px 0" }}>🌙 Dark Mode</div>
        <div style={{ padding: "15px 0" }}>ℹ️ About</div>
      </div>
    </div>
  );
}