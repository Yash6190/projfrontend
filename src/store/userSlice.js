import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "users",
  initialState: {
    list: [],
    searchedUser: null
  },

  reducers: {
    setUsers(state, action) {
      state.list = action.payload;
    },
    setSearchedUser(state, action) {
      state.searchedUser = action.payload;
    }
  }
});

export const { setUsers, setSearchedUser } = userSlice.actions;
export default userSlice.reducer;
