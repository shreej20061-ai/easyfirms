import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const RAILWAY_APP_URL = 'https://railway.app';

// Place this inside your router wrapper in src/App.tsx:
function InfinityFreeAppRedirect() {
  const location = useLocation();

  useEffect(() => {
    const isInfinityFree = window.location.hostname.endsWith('rf.gd');
    const protectedPrefixes = ['/login', '/register', '/checkout', '/pms', '/account'];

    if (
      isInfinityFree &&
      protectedPrefixes.some((prefix) => location.pathname.startsWith(prefix))
    ) {
      window.location.replace(`${RAILWAY_APP_URL}${location.pathname}${location.search}`);
    }
  }, [location.pathname, location.search]);

  return null;
}
