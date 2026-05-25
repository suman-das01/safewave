import { Spinner } from './Spinner';
import { Surface } from './Surface';

type LoadingStateProps = {
  label?: string;
};

export function LoadingState({ label = 'Loading SafeWave' }: LoadingStateProps) {
  return (
    <Surface className="flex min-h-[240px] items-center justify-center p-6">
      <div className="flex items-center gap-3 text-sm text-muted">
        <Spinner />
        <span>{label}</span>
      </div>
    </Surface>
  );
}