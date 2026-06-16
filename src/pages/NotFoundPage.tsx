import { Link } from 'react-router-dom';
import { EmptyState } from '../components/ui/EmptyState';

export function NotFoundPage() {
  return (
    <div className="grid gap-4">
      <EmptyState title="Page not found" description="Route is not part of generated admin process inventory." />
      <Link className="btn btn-primary mx-auto" to="/">Back to dashboard</Link>
    </div>
  );
}
