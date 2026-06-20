/**
 * SSG (Static Site Generation): landing page is public, rendered at build time.
 * getStaticProps runs at build — zero runtime server cost for public pages.
 */
import ThemeToggle from '../components/ThemeToggle/ThemeToggle';

export default function Home({ buildTime }) {
  return (
    <main className="main-content">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-xl)' }}>
        <h1>TaskBoard</h1>
        <ThemeToggle />
      </header>
      <p>A study project demonstrating React, Node.js, GraphQL Apollo, and more.</p>
      <p style={{ color: 'var(--color-text-muted)', marginTop: 'var(--space-md)', fontSize: 'var(--font-size-sm)' }}>
        Built at: {buildTime}
      </p>
      <a href="/boards" style={{ display: 'inline-block', marginTop: 'var(--space-lg)', color: 'var(--color-accent)' }}>
        Go to Boards →
      </a>
    </main>
  );
}

/**
 * SSG: runs at build time, not at request time.
 * Use for pages with content that doesn't change per-user.
 */
export async function getStaticProps() {
  return {
    props: {
      buildTime: new Date().toISOString(),
    },
    revalidate: 3600, // ISR: regenerate every hour
  };
}
