import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { clearRegisterError, registerUser } from './store';

function SignUp() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const registerError = useSelector((state) => state.users.registerError);
  const users = useSelector((state) => state.users.users);

  useEffect(() => () => dispatch(clearRegisterError()), [dispatch]);

  const submit = (data) => {
    const usernameExists = users.some((user) => user.username === data.username.trim());
    dispatch(registerUser(data));
    if (!usernameExists) {
      navigate('/signin');
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="eyebrow">Create account</p>
        <h1>Start shopping faster</h1>
        <form onSubmit={handleSubmit(submit)} className="form-stack">
          <label className="form-field">
            Username
            <input {...register('username', { required: 'Username is required' })} autoComplete="username" />
            {errors.username && <span className="error-text">{errors.username.message}</span>}
          </label>
          <label className="form-field">
            Email
            <input type="email" {...register('email', { required: 'Email is required' })} autoComplete="email" />
            {errors.email && <span className="error-text">{errors.email.message}</span>}
          </label>
          <label className="form-field">
            Password
            <input type="password" {...register('password', { required: 'Password is required', minLength: { value: 4, message: 'Use at least 4 characters' } })} autoComplete="new-password" />
            {errors.password && <span className="error-text">{errors.password.message}</span>}
          </label>
          <label className="form-field">
            Phone
            <input type="tel" {...register('phone', { required: 'Phone number is required' })} autoComplete="tel" />
            {errors.phone && <span className="error-text">{errors.phone.message}</span>}
          </label>
          {registerError && <p className="error-text">{registerError}</p>}
          <button className="btn btn--primary btn--full" type="submit">Create account</button>
        </form>
        <p className="auth-card__footer">
          Already registered? <Link to="/signin">Sign in</Link>
        </p>
      </section>
    </main>
  );
}

export default SignUp;
