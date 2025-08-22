// src/components/PrivateRoute/PrivateRoute.jsx
import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Outlet, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const PrivateRoute = () => {
  const { userToken } = useSelector((state) => state.users);
  const navigate = useNavigate();

  useEffect(() => {
    if (!userToken) {
      toast.warn('יש להתחבר כדי לגשת לדף זה.');
      navigate('/login', { replace: true });
    }
  }, [userToken, navigate]);

  if (!userToken) return null;

  return <Outlet />;
};

export default PrivateRoute;
