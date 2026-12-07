import { createSlice } from "@reduxjs/toolkit";
import { createProjectThunk, updateProjectThunk, deleteProjectThunk } from "./projectSlice";
import {
  createTaskThunk,
  updateTaskThunk,
  changeTaskStatusThunk,
  deleteTaskThunk,
} from "./taskSlice";
import { createMemberThunk, updateMemberThunk, deleteMemberThunk } from "./teamSlice";

const MAX_ENTRIES = 20;

// add one entry at the top, and keep only the latest 20
const log = (state, type, message) => {
  state.unshift({
    id: crypto.randomUUID(),
    type, // "create" | "update" | "status" | "delete"
    message,
    createdAt: new Date().toISOString(),
  });
  state.splice(MAX_ENTRIES);
};

// This slice has no actions of its own: it LISTENS to other slices' successful thunks.
const activitySlice = createSlice({
  name: "activity",
  initialState: [],
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createProjectThunk.fulfilled, (state, { payload }) =>
        log(state, "create", `New project "${payload.name}" created`))
      .addCase(updateProjectThunk.fulfilled, (state, { payload }) =>
        log(state, "update", `Project "${payload.name}" updated`))
      .addCase(deleteProjectThunk.fulfilled, (state, { payload }) =>
        log(state, "delete", `Project "${payload.name}" and its tasks deleted`))
      .addCase(createTaskThunk.fulfilled, (state, { payload }) =>
        log(state, "create", `Task "${payload.title}" created`))
      .addCase(updateTaskThunk.fulfilled, (state, { payload }) =>
        log(state, "update", `Task "${payload.title}" updated`))
      .addCase(changeTaskStatusThunk.fulfilled, (state, { payload }) =>
        log(state, "status", `Task "${payload.title}" moved to ${payload.status}`))
      .addCase(deleteTaskThunk.fulfilled, (state, { payload }) =>
        log(state, "delete", `Task "${payload.title}" deleted`))
      .addCase(createMemberThunk.fulfilled, (state, { payload }) =>
        log(state, "create", `${payload.name} joined the team`))
      .addCase(updateMemberThunk.fulfilled, (state, { payload }) =>
        log(state, "update", `${payload.name}'s profile updated`))
      .addCase(deleteMemberThunk.fulfilled, (state, { payload }) =>
        log(state, "delete", `${payload.name} removed from the team`));
  },
});

export const selectActivity = (state) => state.activity;

export default activitySlice.reducer;
