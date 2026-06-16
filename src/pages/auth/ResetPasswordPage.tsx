import { Link } from 'react-router-dom';
import { TextField } from '../../components/form/TextField';

export function ResetPasswordPage() {
  return (
    <form className="grid gap-4">
      <TextField label="New password" name="password" type="password" required />
      <TextField label="Confirm password" name="confirmPassword" type="password" required />
      <button className="btn btn-primary w-full" type="button">Reset password</button>
      <Link className="text-center text-sm text-primary-700 hover:underline" to="/auth/login">Back to sign in</Link>
    </form>
  );
}
