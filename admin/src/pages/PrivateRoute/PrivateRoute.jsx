// src/components/PrivateRoute/PrivateRoute.jsx
import React, { useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const PrivateRoute = () => {
  const navigate = useNavigate();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    // קח את הטוקן מה-localStorage
    const token = localStorage.getItem('userToken');
    const user = JSON.parse(localStorage.getItem('userInfo'));

    if (token && user && user.isAdmin) {
      setAuthorized(true); // מורשה
    } else {
      toast.warn('אין לך הרשאה לגשת לדף הזה.');
      navigate('/', { replace: true }); // הפניה לדף הבית או דף אחר
    }
  }, [navigate]);

  if (!authorized) return null; // לא מציג עד לבדיקה

  return <Outlet />;
};

export default PrivateRoute;
