// src/styles.js
export const mobileContainer = {
  width: '100%',
  maxWidth: '420px',
  height: '92vh',
  margin: '20px auto',
  border: '1px solid #e0e0e0',
  borderRadius: '20px',
  boxShadow: '0px 8px 24px rgba(0,0,0,0.1)',
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
  backgroundColor: '#fff',
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
};

export const appBody = {
  flex: 1,
  overflowY: 'auto',
  paddingBottom: '20px'
};

export const headerStyle = {
  background: '#008069',
  color: '#fff',
  padding: '18px 20px',
  fontSize: '20px',
  fontWeight: 'bold',
  position: 'sticky',
  top: 0,
  zIndex: 10
};

export const contentArea = {
  padding: '10px'
};

export const itemStyle = {
  display: 'flex',
  alignItems: 'center',
  padding: '15px 10px',
  borderBottom: '1px solid #f2f2f2',
  cursor: 'pointer'
};

export const avatarStyle = {
  width: '45px',
  height: '45px',
  borderRadius: '50%',
  background: '#e9edef',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
};

export const badgeStyle = {
  background: '#25d366',
  color: '#fff',
  borderRadius: '50%',
  padding: '2px 7px',
  fontSize: '12px',
  fontWeight: 'bold'
};

export const btnStyle = {
  background: '#008069',
  color: '#fff',
  border: 'none',
  padding: '10px 20px',
  borderRadius: '20px',
  fontWeight: 'bold',
  marginTop: '15px',
  cursor: 'pointer'
};

export const settingRowStyle = {
  padding: '16px 12px',
  borderBottom: '1px solid #f2f2f2',
  fontSize: '15px',
  cursor: 'pointer'
};

export const navStyle = {
  display: 'flex',
  justifyContent: 'space-around',
  background: '#f7f7f7',
  borderTop: '1px solid #e0e0e0',
  padding: '10px 0 15px 0'
};

export const getLinkStyle = (active) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textDecoration: 'none',
  color: active ? '#008069' : '#54656f',
  fontWeight: active ? 'bold' : 'normal',
  flex: 1
});

export const navLabelStyle = {
  fontSize: '12px',
  marginTop: '4px'
};

//status page styles
