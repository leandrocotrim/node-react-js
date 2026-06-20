import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login, selectAuthLoading } from '../store/slices/authSlice';
import { useRouter } from 'next/router';

export default function LoginPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const loading = useSelector(selectAuthLoading);
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const result = await dispatch(login(form));
    if (login.fulfilled.match(result)) {
      router.push('/boards');
    } else {
      setError(result.payload ?? 'Login failed');
    }
  };

  return (
    <main className="main-content" style={{ maxWidth: '24rem', margin: '4rem auto' }}>
      <h1 style={{ marginBottom: 'var(--space-xl)' }}>Sign in</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        <label>
          Email
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            style={{ display: 'block', width: '100%', padding: 'var(--space-sm)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', marginTop: 'var(--space-xs)' }}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
            style={{ display: 'block', width: '100%', padding: 'var(--space-sm)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', marginTop: 'var(--space-xs)' }}
          />
        </label>
        {error && <p style={{ color: 'var(--color-danger)', fontSize: 'var(--font-size-sm)' }}>{error}</p>}
        <button
          type="submit"
          disabled={loading}
          style={{ padding: 'var(--space-sm)', background: 'var(--color-accent)', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer', fontWeight: '600' }}
        >
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
    </main>
  );
}

export async function getStaticProps() {
  return { props: {} };
}
