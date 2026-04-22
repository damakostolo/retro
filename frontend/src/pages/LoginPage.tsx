import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { getErrorMessage } from '../utils/errors';
import authStyles from '../styles/auth.module.css';
import formStyles from '../styles/forms.module.css';

export const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [formState, setFormState] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const redirectTo = (location.state as { from?: string } | null)?.from || '/profile';

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    try {
      await login(formState);
      navigate(redirectTo, { replace: true });
    } catch (submitError) {
      setError(getErrorMessage(submitError));
    }
  };

  return (
    <section className={authStyles.authShell}>
      <div className={authStyles.authCard}>
        <p className={authStyles.eyebrow}>WELCOME BACK</p>
        <h1>Увійти до Retro Vault</h1>
        <form className={formStyles.stackedForm} onSubmit={handleSubmit}>
          <label className={formStyles.field}>
            <span>Email</span>
            <input
              type="email"
              value={formState.email}
              onChange={(event) => setFormState((current) => ({ ...current, email: event.target.value }))}
              required
            />
          </label>
          <label className={formStyles.field}>
            <span>Password</span>
            <input
              type="password"
              value={formState.password}
              onChange={(event) =>
                setFormState((current) => ({ ...current, password: event.target.value }))
              }
              required
            />
          </label>
          {error && <p className={authStyles.errorText}>{error}</p>}
          <button type="submit" className={formStyles.primaryButton}>
            Login
          </button>
        </form>
        <p className={authStyles.switchText}>
          Ще немає акаунта? <Link to="/register">Створи його</Link>
        </p>
      </div>
    </section>
  );
};
