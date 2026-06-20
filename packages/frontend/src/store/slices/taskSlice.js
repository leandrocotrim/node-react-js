/**
 * Redux Toolkit slice with createEntityAdapter — normalized state.
 * Normalized: { ids: [], entities: {} } — O(1) lookups instead of O(n) array scans.
 */
import { createSlice, createEntityAdapter, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = process.env.NEXT_PUBLIC_API_REST_URL ?? 'http://localhost:3001/api/v1';

export const fetchTasks = createAsyncThunk('tasks/fetchAll', async ({ columnId, token }, { rejectWithValue }) => {
  try {
    const params = columnId ? `?columnId=${columnId}` : '';
    const res = await fetch(`${API_URL}/tasks${params}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error('Failed to fetch tasks');
    const { data } = await res.json();
    return data.items;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const createTask = createAsyncThunk('tasks/create', async ({ taskData, token }, { rejectWithValue }) => {
  try {
    const res = await fetch(`${API_URL}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(taskData),
    });
    if (!res.ok) throw new Error('Failed to create task');
    const { data } = await res.json();
    return data;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

const tasksAdapter = createEntityAdapter();

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: tasksAdapter.getInitialState({ loading: false, error: null }),
  reducers: {
    taskAdded: tasksAdapter.addOne,
    taskUpdated: tasksAdapter.upsertOne,
    taskRemoved: tasksAdapter.removeOne,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        tasksAdapter.setAll(state, action.payload);
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createTask.fulfilled, tasksAdapter.addOne);
  },
});

export const { taskAdded, taskUpdated, taskRemoved } = tasksSlice.actions;
export const {
  selectAll: selectAllTasks,
  selectById: selectTaskById,
  selectIds: selectTaskIds,
} = tasksAdapter.getSelectors((state) => state.tasks);
export const selectTasksLoading = (state) => state.tasks.loading;
export default tasksSlice.reducer;
