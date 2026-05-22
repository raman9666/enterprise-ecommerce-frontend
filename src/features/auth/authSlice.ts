import { createSlice } from "@reduxjs/toolkit";
import { storageUtils } from "../../utils/storageUtils";

type User = {
  id: number;
  name: string;
  email: string;
  role: "USER" | "ADMIN";
};

type AuthState = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
};

const savedUser = storageUtils.getUser();
const savedToken = storageUtils.getToken();


const initialState: AuthState = {
  user: savedUser,
  token: savedToken,
  isAuthenticated: !!savedToken,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;

      storageUtils.setUser(action.payload.user);
      storageUtils.setToken(action.payload.token);
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      

      storageUtils.clearAuth();
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;

export default authSlice.reducer;