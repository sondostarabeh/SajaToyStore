export const fetchAllUsers = async () => {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Failed to fetch users');
    return res.json();
  };