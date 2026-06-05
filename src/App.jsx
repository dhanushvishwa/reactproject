import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { MessageSquare, CircleDot, Users, Phone, Settings } from 'lucide-react';

// Importing Styles
import { mobileContainer, appBody, navStyle, getLinkStyle, navLabelStyle } from './styles';

// Importing Pages
import Chats from './pages/Chats';
import Status from './pages/Status';
import Communities from './pages/Communities';
import Calls from './pages/Calls';
import SettingsPage from './pages/SettingsPage';
import ChatRoom from './pages/ChatRoom'; // <-- இங்க ChatRoom-ஐ இம்போர்ட் பண்ணிக்கோங்க

function AppContent() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;
  const isChatRoom = location.pathname.startsWith('/chat');

  return (
    <div style={mobileContainer}>
      {/* Content Area */}
      <div style={appBody}>
        <Routes>
          <Route path="/" element={<Chats />} />
          <Route path="/status" element={<Status />} />
          <Route path="/communities" element={<Communities />} />
          <Route path="/calls" element={<Calls />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/chat/:id" element={<ChatRoom />} /> 
        </Routes>
      </div>

      {/* Bottom Navigation Links */}
      {!isChatRoom && (
        <nav style={navStyle}>
          <Link to="/" style={getLinkStyle(isActive('/'))}>
            <MessageSquare size={22} />
            <span style={navLabelStyle}>Chats</span>
          </Link>
          <Link to="/status" style={getLinkStyle(isActive('/status'))}>
            <CircleDot size={22} />
            <span style={navLabelStyle}>Updates</span>
          </Link>
          <Link to="/communities" style={getLinkStyle(isActive('/communities'))}>
            <Users size={22} />
            <span style={navLabelStyle}>Communities</span>
          </Link>
          <Link to="/calls" style={getLinkStyle(isActive('/calls'))}>
            <Phone size={22} />
            <span style={navLabelStyle}>Calls</span>
          </Link>
          <Link to="/settings" style={getLinkStyle(isActive('/settings'))}>
            <Settings size={22} />
            <span style={navLabelStyle}>Settings</span>
          </Link>
        </nav>
      )}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}