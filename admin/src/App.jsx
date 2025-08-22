import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Styles from '../../admin/src/App.module.css'; // נניח שיש קובץ CSS מודולרי
import PrivateRoute from '../src/pages/PrivateRoute/PrivateRoute';
import { getUserProfileThunk } from '../../admin/src/store/Slices/usersSlice';
import AdminDashboard from '../src/components/AdminDashboard/' // נניח שיש לך את ה-Thunk הזה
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
	

			<div className={Styles.mainContent}>
			<Routes>
				{/* Private Routes */}

				<Route element={<PrivateRoute />}>
					<Route path='/admin' element={<AdminDashboard/>} />

				</Route>
			</Routes>
			</div>
		</BrowserRouter>
	);
}

export default App;
