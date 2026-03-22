import React, { ComponentType } from 'react';
import { Spinner } from '../components/ui/Spinner';

interface WithLoadingProps {
  isLoading: boolean;
  loadingText?: string;
}

export function withLoading<P extends object>(
  WrappedComponent: ComponentType<P>
) {
  return function WithLoadingComponent({
    isLoading,
    loadingText,
    ...props
  }: P & WithLoadingProps) {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[400px] w-full gap-4">
          <Spinner size="lg" />
          {loadingText && <p className="text-surface-500 font-medium">{loadingText}</p>}
        </div>
      );
    }
    return <WrappedComponent {...(props as P)} />;
  };
}
