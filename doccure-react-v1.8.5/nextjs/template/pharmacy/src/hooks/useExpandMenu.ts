import { useEffect } from 'react';
import { useAppSelector } from '@/hooks/useReduxHooks';

export const useExpandMenu = () => {
  const { miniSidebar, expandMenu } = useAppSelector((state) => state.sidebar);

  useEffect(() => {
    const body = document.body;
    if (miniSidebar && expandMenu) {
      body.classList.add('expand-menu');
    } else {
      body.classList.remove('expand-menu');
    }

    return () => {
      body.classList.remove('expand-menu');
    };
  }, [miniSidebar, expandMenu]);
};
