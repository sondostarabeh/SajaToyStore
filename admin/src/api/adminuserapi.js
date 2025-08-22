const API_URL = "http://localhost:5000/api/admin/users";

// שליפת כל המשתמשים
export async function getAllUsers(token) {
  const res = await fetch(`${API_URL}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.json();
}

// הוספת משתמש חדש
export async function addUser(data, token) {
  const res = await fetch(`${API_URL}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });
  return res.json();
}

// עדכון משתמש
export async function updateUser(id, data, token) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });
  return res.json();
}

// מחיקת משתמש
export async function deleteUser(id, token) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.json();
}
export async function registerUser(data) {
  const res = await fetch(`${API_URL}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    // במקרה של שגיאה נחזיר גם את ההודעה מהשרת
    const errorData = await res.json();
    throw new Error(errorData.message || "Failed to register user");
  }

  return res.json();
}

// utils/auth.js
export async function logout() {
  // מחיקת הטוקן מה-localStorage
  localStorage.removeItem("adminToken");

  // אם משתמשים ב-Redux, אפשר גם לאפס את ה-state:
  // dispatch(logoutAction());

  // אופציונלי: הפניה לדף login
  window.location.href = 'http://localhost:5173'; // עדכן לכתובת המתאימה שלך
}

export async function getUserProfile(token) {
  const res = await fetch(`${API_URL}/profile`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || "Failed to fetch user profile");
  }

  return res.json();
}
