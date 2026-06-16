import { Link } from 'react-router-dom';
import { TextField } from '../../components/form/TextField';

export function RegisterPage() {
  return (
    <form className="grid gap-4">
      <TextField label="Name" name="name" required />
      <TextField label="Email" name="email" type="email" required />
      <TextField label="Password" name="password" type="password" required />
      <button className="btn btn-primary w-full" type="button">Create account</button>
      <p className="text-center text-sm text-slate-600">Already registered? <Link className="text-primary-700 hover:underline" to="/auth/login">Sign in</Link></p>
    </form>
  );
}
