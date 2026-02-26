import type { ComponentType, ReactElement } from 'react';
import { Suspense, lazy } from 'react';

function loadNextDynamic(): ((loader: () => Promise<unknown>, options?: { ssr?: boolean; loading?: () => ReactElement | null }) => ComponentType<any>) | null {
  try {
    const req = (0, eval)('require') as (id: string) => unknown;
    const nextDynamic = req('next/dynamic') as (loader: () => Promise<unknown>, options?: { ssr?: boolean; loading?: () => ReactElement | null }) => ComponentType<any>;
    return nextDynamic;
  } catch {
    return null;
  }
}

export function createLumoraNextLazy<P>(
  loader: () => Promise<{ default: ComponentType<P> }>,
  displayName: string
): ComponentType<P> {
  const nextDynamic = loadNextDynamic();
  if (nextDynamic) {
    const Comp = nextDynamic(loader as unknown as () => Promise<unknown>, { ssr: false, loading: () => null }) as ComponentType<P>;
    (Comp as { displayName?: string }).displayName = displayName;
    return Comp;
  }

  const LazyComp = lazy(loader);
  const FallbackComp = (props: P) => (
    <Suspense fallback={null}>
      <LazyComp {...props} />
    </Suspense>
  );
  (FallbackComp as { displayName?: string }).displayName = displayName;
  return FallbackComp;
}
