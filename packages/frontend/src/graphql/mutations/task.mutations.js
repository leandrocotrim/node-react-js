import { gql } from '@apollo/client';
import { TASK_FIELDS } from '../fragments/task.fragments';

export const CREATE_TASK = gql`
  ${TASK_FIELDS}
  mutation CreateTask($input: CreateTaskInput!) {
    createTask(input: $input) { ...TaskFields }
  }
`;

export const UPDATE_TASK = gql`
  ${TASK_FIELDS}
  mutation UpdateTask($id: ID!, $input: UpdateTaskInput!) {
    updateTask(id: $id, input: $input) { ...TaskFields }
  }
`;

export const DELETE_TASK = gql`
  mutation DeleteTask($id: ID!) {
    deleteTask(id: $id)
  }
`;

export const TASK_UPDATED_SUBSCRIPTION = gql`
  ${TASK_FIELDS}
  subscription TaskUpdated($boardId: ID!) {
    taskUpdated(boardId: $boardId) { ...TaskFields }
  }
`;
