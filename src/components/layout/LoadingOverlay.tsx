import { Loader2 } from 'lucide-react';
import { useOverlayStore } from '../../stores/overlayStore';

export function LoadingOverlay() {
  const count = useOverlayStore((state) => state.count);
  if (count <= 0) return null;

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-white/70" aria-live="polite" aria-busy="true">
      <div className="card flex items-center gap-3 p-4 text-sm font-medium">
        <Loader2 className="h-5 w-5 animate-spin text-primary-600" /> Loading
      </div>
    </div>
  );
}
