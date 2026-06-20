/**
 * SSR (Server-Side Rendering): boards page is authenticated — data fetched per-request.
 * getServerSideProps runs on the server on every request.
 * Hydration: the server sends pre-rendered HTML, React takes over on the client.
 *
 * HYDRATION NOTE: avoid using browser-only APIs (localStorage, window) in component
 * render path — they're not available during SSR. Use useEffect for that.
 */
import { useSelector } from 'react-redux';
import { useQuery } from '@apollo/client';
import { gql } from '@apollo/client';
import ThemeToggle from '../../components/ThemeToggle/ThemeToggle';
import { selectToken } from '../../store/slices/authSlice';

const GET_BOARDS = gql`
  query GetBoards {
    boards {
      id
      title
      ownerId
      createdAt
    }
  }
`;

export default function BoardsPage({ serverBoards }) {
  const token = useSelector(selectToken);
  const { data, loading } = useQuery(GET_BOARDS, { skip: !token });

  const boards = data?.boards ?? serverBoards ?? [];

  return (
    <main className="main-content">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-xl)' }}>
        <h1>My Boards</h1>
        <ThemeToggle />
      </header>

      {loading && <p style={{ color: 'var(--color-text-muted)' }}>Loading...</p>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(16rem, 1fr))', gap: 'var(--space-lg)' }}>
        {boards.map((board) => (
          <a
            key={board.id}
            href={`/boards/${board.id}`}
            style={{
              display: 'block',
              padding: 'var(--space-lg)',
              background: 'var(--color-surface)',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-sm)',
              color: 'var(--color-text-primary)',
              textDecoration: 'none',
              transition: 'box-shadow 150ms ease',
            }}
          >
            <h3>{board.title}</h3>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', marginTop: 'var(--space-xs)' }}>
              {new Date(board.createdAt).toLocaleDateString()}
            </p>
          </a>
        ))}
      </div>
    </main>
  );
}

/**
 * SSR: fetch boards on the server using the token from the cookie (or redirect to login).
 * Benefit: page is fully rendered on first load — no loading spinner for authenticated users.
 */
export async function getServerSideProps(context) {
  const token = context.req.cookies?.token;

  if (!token) {
    return { redirect: { destination: '/login', permanent: false } };
  }

  try {
    const res = await fetch(
      `${process.env.API_REST_URL ?? 'http://localhost:3001'}/api/v1/boards`,
      { headers: { Authorization: `Bearer ${token}` } },
    );
    const json = await res.json();
    return { props: { serverBoards: json.data?.items ?? [] } };
  } catch {
    return { props: { serverBoards: [] } };
  }
}
