import React, { ComponentType, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../../store/hooks';

interface WithAuthProps {
  requiredRole?: 'Admin' | 'User';
}

export function withAuth<P extends object>(
  WrappedComponent: ComponentType<P>,
  { requiredRole }: WithAuthProps = {}
) {
  return function WithAuthComponent(props: P) {
    const { user, token } = useAppSelector((state) => state.auth);
    const navigate = useNavigate();

    useEffect(() => {
      if (!token || !user) {
        navigate('/login', { replace: true });
        return;
      }

      if (requiredRole && user.role !== requiredRole && user.role !== 'Admin') {
        navigate('/dashboard', { replace: true });
      }
    }, [token, user, navigate]);

    // If no user/token, don't render the component
    if (!token || !user) {
      return null;
    }

    // Role check logic
    if (requiredRole && user.role !== requiredRole && user.role !== 'Admin') {
      return null;
    }

    return <WrappedComponent {...props} />;
  };
}
