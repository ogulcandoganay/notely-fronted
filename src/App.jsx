// src/App.jsx - GÜNCELLE
import { Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast'; // Import the Toaster

function App() {
  return (
    // Use a div or React Fragment to wrap multiple components
    <>
      {/* This component will handle the rendering of all toast notifications */}
      <Toaster position="top-right" />

      <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
        <Outlet />
      </div>
    </>
  )
}

export default App