import { createContext, useContext, useEffect, useState } from 'react';
import { applyClientMeta, normalizePath } from './seo.js';

const RouterContext = createContext({
  path: '/',
  navigate: () => {},
});

export function RouterProvider({ initialPath, children }) {
  const [path, setPath] = useState(() => {
    if (initialPath) return normalizePath(initialPath);
    if (typeof window !== 'undefined') return normalizePath(window.location.pathname);
    return '/';
  });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handlePopState = () => {
      const next = normalizePath(window.location.pathname);
      setPath(next);
      applyClientMeta(next);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (to) => {
    const next = normalizePath(to);
    if (typeof window === 'undefined') {
      setPath(next);
      return;
    }
    if (next === path) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', next);
    setPath(next);
    applyClientMeta(next);
    window.scrollTo(0, 0);
  };

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

export function Link({ to, className, children, onClick, ...props }) {
  const { navigate } = useRouter();

  const handleClick = (event) => {
    if (onClick) onClick(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      props.target === '_blank'
    ) {
      return;
    }
    event.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} className={className} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
