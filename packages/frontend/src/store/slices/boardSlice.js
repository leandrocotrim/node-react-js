import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';

const boardsAdapter = createEntityAdapter();

const boardsSlice = createSlice({
  name: 'boards',
  initialState: boardsAdapter.getInitialState({ loading: false, error: null }),
  reducers: {
    boardsLoading: (state) => { state.loading = true; state.error = null; },
    boardsLoaded: (state, action) => {
      state.loading = false;
      boardsAdapter.setAll(state, action.payload);
    },
    boardAdded: boardsAdapter.addOne,
    boardUpdated: boardsAdapter.upsertOne,
    boardRemoved: boardsAdapter.removeOne,
  },
});

export const { boardsLoading, boardsLoaded, boardAdded, boardUpdated, boardRemoved } = boardsSlice.actions;
export const {
  selectAll: selectAllBoards,
  selectById: selectBoardById,
} = boardsAdapter.getSelectors((state) => state.boards);
export default boardsSlice.reducer;
