import { ApolloClient, InMemoryCache, createHttpLink, split } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { GraphQLWsLink } from '@apollo/client/link/subscriptions';
import { createClient } from 'graphql-ws';
import { getMainDefinition } from '@apollo/client/utilities';

const GRAPHQL_URL = process.env.NEXT_PUBLIC_API_GRAPHQL_URL ?? 'http://localhost:4001/graphql';
const GRAPHQL_WS_URL = process.env.NEXT_PUBLIC_API_GRAPHQL_WS_URL ?? 'ws://localhost:4001/graphql';

const httpLink = createHttpLink({ uri: GRAPHQL_URL });

// Attach JWT from localStorage to every request
const authLink = setContext((_, { headers }) => {
  const token = typeof window !== 'undefined' ? window.localStorage.getItem('token') : null;
  return {
    headers: {
      ...headers,
      ...(token && { authorization: `Bearer ${token}` }),
    },
  };
});

// WebSocket link for subscriptions
const wsLink =
  typeof window !== 'undefined'
    ? new GraphQLWsLink(
        createClient({
          url: GRAPHQL_WS_URL,
          connectionParams: () => {
            const token = window.localStorage.getItem('token');
            return token ? { authorization: `Bearer ${token}` } : {};
          },
        }),
      )
    : null;

// Split: subscriptions via WS, queries/mutations via HTTP
const splitLink =
  wsLink
    ? split(
        ({ query }) => {
          const def = getMainDefinition(query);
          return def.kind === 'OperationDefinition' && def.operation === 'subscription';
        },
        wsLink,
        authLink.concat(httpLink),
      )
    : authLink.concat(httpLink);

export const apolloClient = new ApolloClient({
  link: splitLink,
  cache: new InMemoryCache({
    typePolicies: {
      Task: { keyFields: ['id'] },
      Board: { keyFields: ['id'] },
    },
  }),
  defaultOptions: {
    watchQuery: { fetchPolicy: 'cache-and-network' },
    query: { fetchPolicy: 'cache-first' },
  },
});
