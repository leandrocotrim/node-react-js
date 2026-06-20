/**
 * Board component test using msw to mock GraphQL calls.
 * Tests behavior (board renders columns), not implementation details.
 */
import { render, screen } from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing';
import Board from './Board';
import { GET_TASKS } from '../../graphql/queries/task.queries';
import { TASK_UPDATED_SUBSCRIPTION } from '../../graphql/mutations/task.mutations';

const mockBoard = {
  id: 'board-1',
  title: 'Sprint 1',
  columns: [
    { id: 'col-1', title: 'Todo', position: 0, tasks: [] },
    { id: 'col-2', title: 'In Progress', position: 1, tasks: [] },
  ],
};

const mocks = [
  {
    request: { query: GET_TASKS, variables: { page: 1, limit: 100 } },
    result: { data: { tasks: { items: [], total: 0, page: 1, limit: 100 } } },
  },
  {
    request: { query: TASK_UPDATED_SUBSCRIPTION, variables: { boardId: 'board-1' } },
    result: { data: {} },
  },
];

describe('Board component', () => {
  it('renders board title', async () => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <Board board={mockBoard} />
      </MockedProvider>,
    );
    expect(screen.getByText('Sprint 1')).toBeInTheDocument();
  });

  it('renders all column titles', async () => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <Board board={mockBoard} />
      </MockedProvider>,
    );
    expect(screen.getByText('Todo')).toBeInTheDocument();
    expect(screen.getByText('In Progress')).toBeInTheDocument();
  });
});
