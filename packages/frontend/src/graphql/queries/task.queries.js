import { gql } from '@apollo/client';
import { TASK_FIELDS } from '../fragments/task.fragments';

export const GET_TASKS = gql`
  ${TASK_FIELDS}
  query GetTasks($columnId: ID, $page: Int, $limit: Int) {
    tasks(columnId: $columnId, page: $page, limit: $limit) {
      items { ...TaskFields }
      total
      page
      limit
    }
  }
`;

export const GET_TASK = gql`
  ${TASK_FIELDS}
  query GetTask($id: ID!) {
    task(id: $id) { ...TaskFields }
  }
`;
