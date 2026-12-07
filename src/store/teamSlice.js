import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as teamService from "../services/teamServices";

// ---------- Thunks ----------
export const fetchTeam = createAsyncThunk(
  "team/fetch",
  () => teamService.getTeamMembers(),
  { condition: (_, { getState }) => getState().team.status === "idle" },
);

export const createMemberThunk = createAsyncThunk("team/create", (data) =>
  teamService.createMember(data),
);

export const updateMemberThunk = createAsyncThunk("team/update", (member) =>
  teamService.updateMember(member),
);

// safe delete: a member who still has tasks can't be removed
export const deleteMemberThunk = createAsyncThunk(
  "team/delete",
  async (id, { getState }) => {
    const { tasks, team } = getState();

    const taskCount = tasks.items.filter((t) => t.assignedUserId === id).length;
    if (taskCount > 0) {
      throw new Error(
        `This member still has ${taskCount} task(s). Reassign them before removing the member.`,
      );
    }

    const member = team.items.find((m) => m.id === id);
    await teamService.deleteMember(id);
    return member;
  },
);

// ---------- Slice ----------
const teamSlice = createSlice({
  name: "team",
  initialState: { items: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTeam.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchTeam.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchTeam.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(createMemberThunk.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateMemberThunk.fulfilled, (state, action) => {
        const index = state.items.findIndex((m) => m.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(deleteMemberThunk.fulfilled, (state, action) => {
        state.items = state.items.filter((m) => m.id !== action.payload.id);
      });
  },
});

// ---------- Selectors ----------
export const selectTeam = (state) => state.team.items;
export const selectTeamStatus = (state) => state.team.status;
export const selectActiveMembers = (state) =>
  state.team.items.filter((m) => m.status === "Active");

export default teamSlice.reducer;
