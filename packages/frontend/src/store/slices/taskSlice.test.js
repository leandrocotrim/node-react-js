import tasksReducer, { taskAdded, taskRemoved, selectAllTasks, selectTaskById } from './taskSlice';

const initialState = tasksReducer(undefined, { type: '@@INIT' });

describe('tasksSlice reducer', () => {
  it('handles taskAdded', () => {
    const task = { id: '1', title: 'Test task', columnId: 'col-1', priority: 'medium' };
    const state = tasksReducer(initialState, taskAdded(task));
    expect(state.ids).toContain('1');
    expect(state.entities['1']).toEqual(task);
  });

  it('handles taskRemoved', () => {
    const task = { id: '2', title: 'To remove', columnId: 'col-1', priority: 'low' };
    let state = tasksReducer(initialState, taskAdded(task));
    state = tasksReducer(state, taskRemoved('2'));
    expect(state.ids).not.toContain('2');
  });
});

describe('tasksSlice selectors', () => {
  it('selectAllTasks returns all tasks', () => {
    const task = { id: '3', title: 'Select me', columnId: 'col-2', priority: 'high' };
    const state = { tasks: tasksReducer(initialState, taskAdded(task)) };
    expect(selectAllTasks(state)).toEqual(expect.arrayContaining([task]));
  });

  it('selectTaskById returns correct task', () => {
    const task = { id: '4', title: 'Find me', columnId: 'col-1', priority: 'urgent' };
    const state = { tasks: tasksReducer(initialState, taskAdded(task)) };
    expect(selectTaskById(state, '4')).toEqual(task);
  });
});
