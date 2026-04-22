import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { getErrorMessage } from '../utils/errors';
import authStyles from '../styles/auth.module.css';
import formStyles from '../styles/forms.module.css';

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formState, setFormState] = useState({
    username: '',
    email: '',
    password: '',
    avatarUrl: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    try {
      await register(formState);
      navigate('/profile', { replace: true });
    } catch (submitError) {
      setError(getErrorMessage(submitError));
    }
  };

  return (
    <section className={authStyles.authShell}>
      <div className={authStyles.authCard}>
        <p className={authStyles.eyebrow}>CREATE ACCOUNT</p>
        <h1>Реєстрація користувача</h1>
        <form className={formStyles.stackedForm} onSubmit={handleSubmit}>
          <label className={formStyles.field}>
            <span>Username</span>
            <input
              value={formState.username}
              onChange={(event) =>
                setFormState((current) => ({ ...current, username: event.target.value }))
              }
              required
            />
          </label>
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
              minLength={6}
              value={formState.password}
              onChange={(event) =>
                setFormState((current) => ({ ...current, password: event.target.value }))
              }
              required
            />
          </label>
          <label className={formStyles.field}>
            <span>Avatar URL</span>
            <input
              type="url"
              value={formState.avatarUrl}
              onChange={(event) =>
                setFormState((current) => ({ ...current, avatarUrl: event.target.value }))
              }
              placeholder="https://..."
            />
          </label>
          {error && <p className={authStyles.errorText}>{error}</p>}
          <button type="submit" className={formStyles.primaryButton}>
            Створити акаунт
          </button>
        </form>
        <p className={authStyles.switchText}>
          Вже є акаунт? <Link to="/login">Увійти</Link>
        </p>
      </div>
    </section>
  );
};
