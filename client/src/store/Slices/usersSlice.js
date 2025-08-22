import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getUserProfile, loginUser, logoutUser, registerUser,updateUser } from "../../api/userapi";
import { toast } from "react-toastify";
// Thunks
export const registerUserThunk = createAsyncThunk(
  "users/register",
  async (userData, { rejectWithValue }) => {
    try {
      const data = await registerUser(userData);
      localStorage.setItem("userToken", data.token);
      localStorage.setItem("userInfo", JSON.stringify(data.user));
      toast.success(data.message); // הצגת הודעת הצלחה מהשרת
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const loginUserThunk = createAsyncThunk(
  "users/login",
  async (userData, { rejectWithValue }) => {
    try {
      const data = await loginUser(userData);
      console.log("dat",data)
      localStorage.setItem("userToken", data.token);
      localStorage.setItem("userInfo", data.userInfo);
      return data
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const logoutUserThunk = createAsyncThunk(
  "users/logout",
  async (_, { rejectWithValue }) => {
    try {
      await logoutUser();
      localStorage.removeItem("userToken");
      localStorage.removeItem("userInfo");
      return true;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const getUserProfileThunk = createAsyncThunk(
  "users/getUserProfile",
  async (_, { rejectWithValue, getState }) => {
    try {
      const token = getState().users.userToken || localStorage.getItem("userToken");
      if (!token) throw new Error("No token found!");
      const data = await getUserProfile(token);
      return data;
    } catch (error) {
      localStorage.removeItem("userToken");
      localStorage.removeItem("userInfo");
      return rejectWithValue(error.message);
    }
  }
);
export const updateUserThunk = createAsyncThunk(
  'users/updateUser',
  async ({ id, updatedData, token }, thunkAPI) => {
    try {
      // אם אין token, נשלוף מ־state או מ־localStorage
      const state = thunkAPI.getState();
      const safeToken = token || state.users.userToken || localStorage.getItem("userToken");
      if (!safeToken) throw new Error("No token available for update");

      // אם אין id, נשלוף מ־state
      const safeId = id || state.users.userInfo?._id || JSON.parse(localStorage.getItem("userInfo"))?._id;
      if (!safeId) throw new Error("No user ID available for update");

      return await updateUser(safeId, updatedData, safeToken);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// קריאה בטוחה ל-localStorage
let userToken = localStorage.getItem("userToken") || null;
let userInfo = null;
try {
  const storedUser = localStorage.getItem("userInfo");
  if (storedUser && storedUser !== "undefined") {
    userInfo = JSON.parse(storedUser);
  }
} catch (error) {
  console.error("Error parsing userInfo from localStorage:", error);
  userInfo = null;
}

const authState = userInfo ? "success" : "idle";

// Slice
const userSlice = createSlice({
  name: "users",
  initialState: {
    userToken: userToken,
    userInfo: userInfo,
    statusAuth: authState, // 'idle' | 'loading' | 'success' | 'failed'
    statusProfile: "idle", // 'idle' | 'loading' | 'success' | 'failed'
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerUserThunk.pending, (state) => {
        state.statusAuth = "loading";
        state.error = null;
      })
      .addCase(registerUserThunk.fulfilled, (state, action) => {
        state.statusAuth = "success";
        state.userInfo = {
          _id: action.payload._id,
          username: action.payload.username,
          email: action.payload.email,
          isAdmin: action.payload.isAdmin,
        };
        state.userToken = action.payload.token;
      })

      .addCase(registerUserThunk.rejected, (state, action) => {
        state.statusAuth = "failed";
        state.error = action.payload;
        state.userInfo = null;
        state.userToken = null;
      })
      // Login
      .addCase(loginUserThunk.pending, (state) => {
        state.statusAuth = "loading";
        state.error = null;
      })
      .addCase(loginUserThunk.fulfilled, (state, action) => {
        state.statusAuth = "success";
        console.log(action.payload._id,"from slice")
        const isAdminBool =action.payload.isAdmin === true || action.payload.isAdmin === "true";
        state.userInfo = {
          _id: action.payload._id,
          username: action.payload.username,
          email: action.payload.email,
          isAdmin: isAdminBool,
        };
        console.log(isAdminBool,"isAdminBool")
        state.userToken = action.payload.token;
        localStorage.setItem("userInfo", JSON.stringify(state.userInfo));
  localStorage.setItem("userToken", state.userToken);
      })
      
      .addCase(loginUserThunk.rejected, (state, action) => {
        state.statusAuth = "failed";
        state.error = action.payload;
        state.userInfo = null;
        state.userToken = null;
      })
      // Logout
      .addCase(logoutUserThunk.fulfilled, (state) => {
        state.statusAuth = "idle";
        state.userInfo = null;
        state.userToken = null;
        state.error = null;
      })
      .addCase(logoutUserThunk.rejected, (state, action) => {
        state.error = action.payload;
      })
      // Get Profile
      .addCase(getUserProfileThunk.pending, (state) => {
        state.statusProfile = "loading";
        state.error = null;
      })
      .addCase(getUserProfileThunk.fulfilled, (state, action) => {
        state.statusProfile = "success";
        state.userInfo = action.payload.user;
        state.userToken = action.payload.token;
      })
      .addCase(getUserProfileThunk.rejected, (state, action) => {
        state.statusProfile = "failed";
        state.error = action.payload;
        state.userInfo = null;
        state.userToken = null;
      })
      .addCase(updateUserThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.userInfo = {
          _id: action.payload._id,
          username: action.payload.username,
          email: action.payload.email,
          isAdmin: action.payload.isAdmin,
        };
        state.userToken = action.payload.token;
      })
      
      .addCase(updateUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default userSlice.reducer;
