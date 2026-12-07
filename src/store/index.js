import { configureStore } from "@reduxjs/toolkit";
import projectReducer from "./projectSlice";
import taskReducer from "./taskSlice";
import teamReducer from "./teamSlice";
import activityReducer from "./activitySlice";
import preferencesReducer, { DEFAULT_PREFERENCES } from "./preferencesSlice";
import { loadData, loadObject, saveData } from "../services/storage";
import { STORAGE_KEYS } from "../utils/constants";

// preferences and activity are loaded straight away (no fake server needed)
const savedPrefs = loadObject(STORAGE_KEYS.preferences, {});

export const store = configureStore({
  reducer: {
    projects: projectReducer,
    tasks: taskReducer,
    team: teamReducer,
    activity: activityReducer,
    preferences: preferencesReducer,
  },
  preloadedState: {
    activity: loadData(STORAGE_KEYS.activity, []),
    preferences: {
      ...DEFAULT_PREFERENCES,
      ...savedPrefs,
      notifications: { ...DEFAULT_PREFERENCES.notifications, ...savedPrefs.notifications },
    },
  },
});

// ---------- Central persistence: Redux → LocalStorage ----------
// Saves a part of the store ONLY when it actually changes.
let previous = store.getState();

store.subscribe(() => {
  const current = store.getState();

  // lists loaded from the mock API: save only after loading succeeded
  ["projects", "tasks", "team"].forEach((name) => {
    if (current[name].status === "succeeded" && current[name].items !== previous[name].items) {
      saveData(STORAGE_KEYS[name], current[name].items);
    }
  });

  if (current.activity !== previous.activity) {
    saveData(STORAGE_KEYS.activity, current.activity);
  }

  // preferences share a key with the theme, so merge instead of overwriting
  if (current.preferences !== previous.preferences) {
    const saved = loadObject(STORAGE_KEYS.preferences, {});
    saveData(STORAGE_KEYS.preferences, { ...saved, ...current.preferences });
  }

  previous = current;
});
