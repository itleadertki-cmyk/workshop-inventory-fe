import { FormEvent, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { TextField } from '../../components/form/TextField';
import { useAuthStore } from '../../stores/authStore';

export function LoginPage() {
  const [email, setEmail] = useState('admin@example.com');
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();
  const location = useLocation();
  const target = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ?? '/';

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    login(email);
    navigate(target, { replace: true });
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit}>
      <TextField label="Email" name="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
      <TextField label="Password" name="password" type="password" defaultValue="password" required />
      <button className="btn btn-primary w-full" type="submit">Sign in</button>
      <div className="flex justify-between text-sm text-slate-600">
        <Link className="text-primary-700 hover:underline" to="/auth/register">Register</Link>
        <Link className="text-primary-700 hover:underline" to="/auth/forgot-password">Forgot password?</Link>
      </div>
    </form>
  );
}
