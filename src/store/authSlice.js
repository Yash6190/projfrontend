// src/store/authSlice.js
import { createSlice } from "@reduxjs/toolkit";

// ⭐ Read saved user safely (NO JSON.parse error)
let savedUser = null;

try {
  const raw = sessionStorage.getItem("uinfo");
  if (raw) savedUser = JSON.parse(raw);
} catch (e) {
  savedUser = null; // fallback safely
}

const initialState = {
  user: savedUser,          // ⭐ restored user OR null
  isLoggedIn: !!savedUser,  // ⭐ true only if user exists
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // ⭐ Login (save to storage + redux)
    setLogin: (state, action) => {
      state.user = action.payload;
      state.isLoggedIn = true;
      sessionStorage.setItem("uinfo", JSON.stringify(action.payload));
    },

    // ⭐ Logout
    setLogout: (state) => {
      state.user = null;
      state.isLoggedIn = false;
      sessionStorage.removeItem("uinfo");
    },

    // ⭐ Restore from storage
    restoreUser: (state, action) => {
      state.user = action.payload;
      state.isLoggedIn = true;
      sessionStorage.setItem("uinfo", JSON.stringify(action.payload));
    }
  },
});

export const { setLogin, setLogout, restoreUser } = authSlice.actions;
export default authSlice.reducer;
