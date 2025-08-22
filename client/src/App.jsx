import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Styles from './App.module.css';
import AuthForm from './components/AuthForm/AuthForm';
import Profile from './components/Profile/Profile';
import PrivateRoute from './PrivateRoute/PrivateRoute';
import HomePage from '../../client/src/pages/HomePage/HomePage';
import { getUserProfileThunk } from './store/Slices/usersSlice';
import NavbarTop from '../src/components/Navbartop/NavbarTop'
import Header from './components/Header/Header';
import Dashboard from '../../admin/src/components/adminDashboard';

function App() {
	const dispatch = useDispatch();
	const { userToken, userInfo } = useSelector((state) => state.users);

	useEffect(() => {
		if (userToken && !userInfo) {
			dispatch(getUserProfileThunk());
		}
	}, [userToken, userInfo, dispatch]);

	return (
		<BrowserRouter>
			      <ToastContainer
        position="bottom-left"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />

			{/* Navbar יחיד */}
			<Header/>
<NavbarTop/>
			<div className={Styles.mainContent}>
			<Routes>
				<Route path='/' element={<HomePage />} />
				<Route path='/login' element={<AuthForm type='login' />} />
				<Route path='/register' element={<AuthForm type='register' />} />

				{/* Private Routes */}
				<Route element={<PrivateRoute />}>
					<Route path='/profile' element={<Profile />} />

				</Route>
			</Routes>
			</div>
		</BrowserRouter>
	);
}

export default App;
