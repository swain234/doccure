"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useBootstrapTooltips } from '@/hooks/useBootstrapTooltips';

// Only import this component on the client side
export const dynamic = 'force-dynamic';

const BootstrapJs = () => {
  const pathname = usePathname();

  useEffect(() => {
    // Only import Bootstrap JS on the client side
    if (typeof window !== 'undefined') {
      import('bootstrap/dist/js/bootstrap.bundle.min.js')
        .then(() => {
          // Initialize tooltips after Bootstrap is loaded
          useBootstrapTooltips([pathname]);
        })
        .catch(error => {
          console.error('Failed to load Bootstrap JS:', error);
        });
    }
  }, [pathname]);

  return null;
};

export default BootstrapJs;