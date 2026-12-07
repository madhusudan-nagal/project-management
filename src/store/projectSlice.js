import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as projectService from "../services/projectServices";
import { deleteMemberThunk } from "./teamSlice";

// ---------- Thunks (call the service; the slice reacts to the result) ----------
export const fetchProjects = createAsyncThunk(
  "projects/fetch",
  () => projectService.getProjects(),
  // load only once, even if several pages ask for it
  { condition: (_, { getState }) => getState().projects.status === "idle" },
);

export const createProjectThunk = createAsyncThunk("projects/create", (data) =>
  projectService.createProject(data),
);

export const updateProjectThunk = createAsyncThunk("projects/update", (project) =>
  projectService.updateProject(project),
);

// returns the whole deleted project, so other slices know its id AND name
export const deleteProjectThunk = createAsyncThunk(
  "projects/delete",
  async (id, { getState }) => {
    const project = getState().projects.items.find((p) => p.id === id);
    await projectService.deleteProject(id);
    return project;
  },
);

// ---------- Slice ----------
const projectSlice = createSlice({
  name: "projects",
  initialState: { items: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(createProjectThunk.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateProjectThunk.fulfilled, (state, action) => {
        const index = state.items.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(deleteProjectThunk.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload.id);
      })
      // a member was removed → take them off every project
      .addCase(deleteMemberThunk.fulfilled, (state, action) => {
        state.items.forEach((project) => {
          project.assignedUserIds = (project.assignedUserIds || []).filter(
            (userId) => userId !== action.payload.id,
          );
        });
      });
  },
});

// ---------- Selectors ----------
export const selectProjects = (state) => state.projects.items;
export const selectProjectsStatus = (state) => state.projects.status;
export const selectProjectsError = (state) => state.projects.error;
export const selectProjectById = (id) => (state) =>
  state.projects.items.find((p) => p.id === id);

export default projectSlice.reducer;
