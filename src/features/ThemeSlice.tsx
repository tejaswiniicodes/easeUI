import { createSlice } from "@reduxjs/toolkit";
import { applyTheme, getInitialTheme, persistTheme, type ThemeMode } from "@/libs/theme";

export type ThemeState = {
  mode: "light" | "dark";
};

const initialState: ThemeState = {
  mode: getInitialTheme(),
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === "light" ? "dark" : "light";
      applyTheme(state.mode);
      persistTheme(state.mode);
    },
    setTheme: (state, action: { payload: ThemeMode }) => {
      state.mode = action.payload;
      applyTheme(action.payload);
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
