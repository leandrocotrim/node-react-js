/**
 * Next.js custom App — wraps every page with global providers.
 * Provider order matters: ApolloProvider needs to be above any component using useQuery.
 */
import { ApolloProvider } from '@apollo/client';
import { Provider as ReduxProvider } from 'react-redux';
import { apolloClient } from '../graphql/client';
import { store } from '../store';
import { ThemeProvider } from '../context/ThemeContext';
import ErrorBoundary from '../components/ErrorBoundary/ErrorBoundary';
import '../styles/globals.css';

export default function App({ Component, pageProps }) {
  return (
    <ReduxProvider store={store}>
      <ApolloProvider client={apolloClient}>
        <ThemeProvider>
          <ErrorBoundary>
            <div className="app-layout">
              <Component {...pageProps} />
            </div>
          </ErrorBoundary>
        </ThemeProvider>
      </ApolloProvider>
    </ReduxProvider>
  );
}
