import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as taskService from "../services/taskServices";
import { deleteProjectThunk } from "./projectSlice";

// ---------- Thunks ----------
export const fetchTasks = createAsyncThunk(
  "tasks/fetch",
  () => taskService.getTasks(),
  { condition: (_, { getState }) => getState().tasks.status === "idle" },
);

export const createTaskThunk = createAsyncThunk("tasks/create", (data) =>
  taskService.createTask(data),
);

export const updateTaskThunk = createAsyncThunk("tasks/update", (task) =>
  taskService.updateTask(task),
);

// only the status changes (Kanban buttons, details popup)
export const changeTaskStatusThunk = createAsyncThunk(
  "tasks/changeStatus",
  ({ id, status }, { getState }) => {
    const task = getState().tasks.items.find((t) => t.id === id);
    return taskService.updateTask({ ...task, status });
  },
);

// returns the whole deleted task, so the activity log can show its title
export const deleteTaskThunk = createAsyncThunk(
  "tasks/delete",
  async (id, { getState }) => {
    const task = getState().tasks.items.find((t) => t.id === id);
    await taskService.deleteTask(id);
    return task;
  },
);

// replace one task in the list
const replaceTask = (state, action) => {
  const index = state.items.findIndex((t) => t.id === action.payload.id);
  if (index !== -1) state.items[index] = action.payload;
};

// ---------- Slice ----------
const taskSlice = createSlice({
  name: "tasks",
  initialState: { items: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(createTaskThunk.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateTaskThunk.fulfilled, replaceTask)
      .addCase(changeTaskStatusThunk.fulfilled, replaceTask)
      .addCase(deleteTaskThunk.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload.id);
      })
      // a project was deleted → delete its tasks too
      .addCase(deleteProjectThunk.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.projectId !== action.payload.id);
      });
  },
});

// ---------- Selectors ----------
export const selectTasks = (state) => state.tasks.items;
export const selectTasksStatus = (state) => state.tasks.status;
export const selectTasksError = (state) => state.tasks.error;

export default taskSlice.reducer;
