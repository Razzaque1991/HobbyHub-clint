import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-2xl mb-4">Page Not Found</p>
      <img 
        src="https://i.ibb.co/C3CRhF30/404-error-page-explorer-man-260nw-2161180329.webp" 
        alt="Illustration of 404 error - page not found" 
        className="mb-6"
      />
      <Link to="/" className="btn btn-primary">
        Go to Home
      </Link>
    </div>
  );
}

export default NotFound;
