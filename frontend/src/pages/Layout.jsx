import React from 'react';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div>
        {/* <header></header> */}
        <div className="border-b">
            
        </div>
        {/* <body></body> */}
        <div className="flex">
            <Outlet>

            </Outlet>
        </div>
        {/* <footer></footer> */}
    </div>
  );
}

export default Layout;
