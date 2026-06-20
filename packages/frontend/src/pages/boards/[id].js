import Board from '../../components/Board/Board';
import ErrorBoundary from '../../components/ErrorBoundary/ErrorBoundary';

export default function BoardPage({ board }) {
  if (!board) return <p>Board not found</p>;
  return (
    <main className="main-content">
      <ErrorBoundary>
        <Board board={board} />
      </ErrorBoundary>
    </main>
  );
}

export async function getServerSideProps({ params, req }) {
  const token = req.cookies?.token;
  if (!token) return { redirect: { destination: '/login', permanent: false } };

  try {
    const res = await fetch(
      `${process.env.API_REST_URL ?? 'http://localhost:3001'}/api/v1/boards/${params.id}`,
      { headers: { Authorization: `Bearer ${token}` } },
    );
    if (!res.ok) return { notFound: true };
    const json = await res.json();
    return { props: { board: json.data } };
  } catch {
    return { notFound: true };
  }
}
