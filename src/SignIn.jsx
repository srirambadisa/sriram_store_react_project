import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { clearLoginError, logInUser } from './store';

function SignIn() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useSelector((state) => state.users.isAuthenticated);
  const loginError = useSelector((state) => state.users.loginError);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/home');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => () => dispatch(clearLoginError()), [dispatch]);

  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="eyebrow">Welcome back</p>
        <h1>Sign in to RamStore</h1>
        <form onSubmit={handleSubmit((data) => dispatch(logInUser(data)))} className="form-stack">
          <label className="form-field">
            Username
            <input {...register('username', { required: 'Username is required' })} autoComplete="username" />
            {errors.username && <span className="error-text">{errors.username.message}</span>}
          </label>
          <label className="form-field">
            Password
            <input type="password" {...register('password', { required: 'Password is required' })} autoComplete="current-password" />
            {errors.password && <span className="error-text">{errors.password.message}</span>}
          </label>
          {loginError && <p className="error-text">{loginError}</p>}
          <button className="btn btn--primary btn--full" type="submit">Sign in</button>
        </form>
        <p className="auth-card__footer">
          New customer? <Link to="/signup">Create an account</Link>
        </p>
      </section>
    </main>
  );
}

export default SignIn;
