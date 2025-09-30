import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Tabs() {
  const location = useLocation(); // get current path

  return (
    <div style={{ position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: "#fff",
        borderBottom: "1px solid #0D6EFD",
        boxShadow: "0px 4px 10px #0d6dfd46", }}>
           <div className='container ' >
              <div style={{ display: 'flex', gap: '10px', }}>
                <Link
                  to="/dashboard"
                  style={{
                    padding: '20px',
                    fontSize:'28px',           
                    fontWeight:700,
                    textDecoration: 'none',
                    borderBottom: location.pathname === '/dashboard' ? '3px solid #0D6EFD' : 'none'
                  }}
                >
                  Dashboard
                </Link>
                <Link
                  to="/patient"
                  style={{
                    padding: '20px',
                    fontSize:'28px',
                    fontWeight:700,
                    textDecoration: 'none',
                    borderBottom: location.pathname === '/patient' ? '3px solid #0D6EFD' : 'none'
                  }}
                >
                  Patient Details
                </Link>
              </div>
           </div>
     </div>
  );
}

export default Tabs;