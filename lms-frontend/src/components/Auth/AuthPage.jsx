import React, { useState } from 'react';
import Login from './Login';
import SignUp from './SignUp';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const toggleForm = () => setIsLogin(!isLogin);

  return (
    <div style={{ padding: '2rem', maxWidth: '400px', margin: 'auto' }}>
      {isLogin ? <Login onToggle={toggleForm} /> : <SignUp onToggle={toggleForm} />}
    </div>
  );
};

export default AuthPage;

