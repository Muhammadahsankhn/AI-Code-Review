import React, { useState, useEffect } from 'react';
import Registration from './Registration';
import Login from './Login';
import classnames from 'classnames';

const OverlayPanel = ({ onToggle, isLeft }) => (
  <div className="w-full sm:w-1/2 flex flex-col items-center justify-center px-6 sm:px-10 text-center">
    <h2 className="text-2xl sm:text-3xl font-bold">{isLeft ? "Welcome Back!" : "Hello!"}</h2>
    <p className="text-xs sm:text-sm my-4">
      {isLeft
        ? "To stay connected with us please login with your personal info."
        : "Already have an account?"}
    </p>
    <button
      onClick={onToggle}
      className="mt-4 border outline-none px-4 sm:px-6 py-2 rounded-full font-bold uppercase text-xs sm:text-sm hover:bg-white hover:text-amber-600 transition cursor-pointer"
    >
      {isLeft ? "Register" : "Login"}
    </button>
  </div>
);

const AuthSlider = ({ onLoginSuccess, onClose }) => {
  const [isLogin, setIsLogin] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser && storedUser !== "undefined") {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Error loading user from localStorage:", error);
    }
  }, []);

  const handleSuccess = (userData) => {
    setUser(userData);
    onLoginSuccess?.(userData);
    onClose?.();
  };

  if (user) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 px-4">
      <div className="relative w-full sm:w-[768px] max-w-full h-auto sm:h-[500px] overflow-hidden bg-gray-200 rounded-xl shadow-2xl">
        
        {/* Sliding Forms Container */}
        <div
          className={classnames(
            "absolute top-0 left-0 w-[200%] h-full flex transition-transform duration-700 ease-in-out",
            {
              '-translate-x-1/2': isLogin,
              'translate-x-0': !isLogin,
            }
          )}
        >
          <div className="w-full h-full flex justify-center items-center p-6 sm:p-10">
            <div className="w-full h-full">
              <Registration onSuccess={handleSuccess} />
            </div>
          </div>

          <div className="w-full h-full flex justify-center items-center p-6 sm:p-10 max-w-md mx-auto">
            <div className="w-full h-full">
              <Login onSuccess={handleSuccess} />
            </div>
          </div>
        </div>

        {/* Overlay Container */}
        <div
  className={classnames(
    "absolute top-0 left-1/2 w-1/2 h-full overflow-hidden z-10 transition-transform duration-700 ease-in-out",
    {
      '-translate-x-full': isLogin,
      'translate-x-0': !isLogin,
    }
  )}
>
          <div
            className={`absolute left-[-100%] w-[200%] h-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-zinc-800 to-zinc-500 text-white flex`}
            style={{
              transform: isLogin ? 'translateX(50%)' : 'translateX(0)',
            }}
          >
            <OverlayPanel isLeft={true} isLogin={isLogin} onToggle={() => setIsLogin(false)} />
            <OverlayPanel isLeft={false} isLogin={isLogin} onToggle={() => setIsLogin(true)} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthSlider;