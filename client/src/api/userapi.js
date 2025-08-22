const API_URL = 'http://localhost:5000/api/users'; // שימי כתובת מתאימה


export const registerUser = async (userData) => {
  try {

    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
  
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message||'Failed to register user');
    }

    return await response.json();
  } catch (error) {
    console.error('Error registering user:', error);
    throw error;
  }
}
export const loginUser = async (userData) => {
    try {
      console.log(userData)
        const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
        credentials: "include" // 👈 כאן מחוץ ל-headers

        });
    
        if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message||'Failed to login user');
        }
    
        return await response.json();
    } catch (error) {
        console.error('Error logging in user:', error);
        throw error;
    }
    }
export const logoutUser = async () => {
   return true;
}
export const getUserProfile = async (token) => {
    try {
        const response = await fetch(`${API_URL}/profile`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": `Bearer ${token}`,
        
        },
        });
    
        if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message||'Failed to fetch user profile');
        }
    
        return await response.json();
    } catch (error) {
        console.error('Error fetching user profile:', error);
        throw error;
    }
    }

export const updateUser = async (_id, updatedData, token) => {
      try {
        console.log(_id)
        const res = await fetch(`${API_URL}/${_id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(updatedData),
        });
    
        if (!res.ok) {
          const errorData = await res.json();
          throw new Error(errorData.message || 'Failed to update user');
        }
    
        return await res.json();
      } catch (error) {
        console.error('Error updating user:', error);
        throw error;
      }
    };
  
