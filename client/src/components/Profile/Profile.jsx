import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import styles from './Profile.module.css';
import { logoutUserThunk, getUserProfileThunk, updateUserThunk } from '../../store/Slices/usersSlice';
import { useCallback } from 'react';
const Profile = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { userInfo, userToken, statusProfile, error } = useSelector((state) => state.users);

    // State לטופס עדכון
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');

    useEffect(() => {
        if (!userToken) {
            toast.info('Please Login.');
            navigate('/login');
        } else if (!userInfo && statusProfile === 'idle') {
            dispatch(getUserProfileThunk());
        }
    }, [userInfo, userToken, statusProfile, navigate, dispatch]);

    useEffect(() => {
        if (statusProfile === 'failed' && error) {
            toast.error('Error loading profile, please reconnect');
            dispatch(logoutUserThunk());
        }
    }, [statusProfile, error, dispatch]);

    useEffect(() => {
        if (userInfo) {
            setUsername(userInfo.username);
            setEmail(userInfo.email);
        }
    }, [userInfo]);

    const handleLogout = () => {
        dispatch(logoutUserThunk());
        toast.info('Logout Success');
        navigate('/login');
    };

    const handleUpdateUser = useCallback((e) => {
        e.preventDefault();
        if (!userInfo || !userInfo._id) {
          console.error('אין מידע על המשתמש - כנראה לא מחובר');
          return;
        }
        dispatch(
          updateUserThunk({
            id: userInfo._id,
            updatedData: { username, email },
          })
        );
      }, [userInfo, dispatch, username, email]);
    

    return (
        <div className={styles.profileContainer}>
            <h2>User Profile</h2>
            <div className={styles.profileDetails}>
                <p>
                    <strong>User Name: </strong> {userInfo?.username}
                </p>
                <p>
                    <strong>Email: </strong> {userInfo?.email}
                </p>
            </div>

            <h3>Update Your Info</h3>
            <form className={styles.updateForm} onSubmit={handleUpdateUser}>
                <div className={styles.formGroup}>
                    <label htmlFor="username">Username:</label>
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                <div className={styles.formGroup}>
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">Update</button>
            </form>

            <button onClick={handleLogout}>Logout</button>
        </div>
    );
};

export default Profile;
