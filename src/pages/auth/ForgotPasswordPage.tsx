import { Link } from 'react-router-dom';
import { TextField } from '../../components/form/TextField';

export function ForgotPasswordPage() {
  return (
    <form className="grid gap-4">
      <TextField label="Email" name="email" type="email" hint="We will send password reset instructions." required />
      <button className="btn btn-primary w-full" type="button">Send reset link</button>
      <Link className="text-center text-sm text-primary-700 hover:underline" to="/auth/login">Back to sign in</Link>
    </form>
  );
}
