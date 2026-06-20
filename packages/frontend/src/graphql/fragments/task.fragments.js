/**
 * GraphQL fragments — DRY: define field selection once, reuse across queries/mutations.
 */
import { gql } from '@apollo/client';

export const TASK_FIELDS = gql`
  fragment TaskFields on Task {
    id
    title
    description
    priority
    dueDate
    tags
    columnId
    isOverdue
    assignee {
      id
      name
    }
    createdAt
    updatedAt
  }
`;
