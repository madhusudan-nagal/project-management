import { createSlice } from "@reduxjs/toolkit";

// user settings (the theme itself lives in ThemeContext)
export const DEFAULT_PREFERENCES = {
  defaultTaskView: "kanban", // "kanban" | "table"
  notifications: {
    taskAssigned: true,
    statusChanges: true,
    dueReminders: false,
  },
};

const preferencesSlice = createSlice({
  name: "preferences",
  initialState: DEFAULT_PREFERENCES,
  reducers: {
    setDefaultTaskView: (state, action) => {
      state.defaultTaskView = action.payload;
    },
    toggleNotification: (state, action) => {  
      const key = action.payload;
      state.notifications[key] = !state.notifications[key];
    },
  },
});

export const { setDefaultTaskView, toggleNotification } = preferencesSlice.actions;
export const selectPreferences = (state) => state.preferences;

export default preferencesSlice.reducer;
