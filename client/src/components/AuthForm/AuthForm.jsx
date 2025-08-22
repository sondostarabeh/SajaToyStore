// src/components/AuthForm/AuthForm.jsx
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import styles from './AuthForm.module.css';
import { loginUserThunk, registerUserThunk } from '../../store/Slices/usersSlice';

const AuthForm = ({ type }) => {
  const isLogin = type === 'login';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { statusAuth, error, userInfo, userToken } = useSelector(state => state.users);

  // Use effect to handle login success
  useEffect(() => {
    if (statusAuth === 'success' && userInfo && userToken) {
      if (userInfo.isAdmin) {
        // שליחת userToken ו-userInfo לפרויקט אחר דרך query params
        const userString = encodeURIComponent(JSON.stringify(userInfo));
        console.log(userString, "userString");
        window.location.href = `http://localhost:5174/admin?token=${userToken}&user=${userString}`;
      } else {
        toast.success(`Welcome ${userInfo.username}`);
        navigate('/profile');
      }
    } else if (statusAuth === 'failed' && error) {
      toast.error(error);
    }
  }, [statusAuth, error, userInfo, userToken, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      dispatch(loginUserThunk({ email, password }));
    } else {
      dispatch(registerUserThunk({ username, email, password }));
    }
  };

  return (
    <div className={styles.authContainer}>
      <h2>{isLogin ? 'התחברות' : 'הרשמה'}</h2>
      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <div className={styles.formGroup}>
            <label htmlFor='username'>שם משתמש:</label>
            <input
              type='text'
              id='username'
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
        )}
        <div className={styles.formGroup}>
          <label htmlFor='email'>אימייל:</label>
          <input
            type='email'
            id='email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor='password'>סיסמה:</label>
          <input
            type='password'
            id='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type='submit' className={styles.submitButton}>
          {isLogin ? 'התחבר' : 'הירשם'}
        </button>
      </form>

      <div className={styles.authSwitch}>
        {isLogin ? (
          <p>
            אין לך חשבון?{' '}
            <span onClick={() => navigate('/register')} className={styles.link}>
              הירשם
            </span>
          </p>
        ) : (
          <p>
            יש לך חשבון?{' '}
            <span onClick={() => navigate('/login')} className={styles.link}>
              התחבר
            </span>
          </p>
        )}
      </div>
    </div>
  );
};

export default AuthForm;
