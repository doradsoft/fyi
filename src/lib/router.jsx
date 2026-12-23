import { createContext, useContext, useEffect, useState } from 'react';
import { localizePath, splitPath } from './i18n.js';
import { applyClientMeta, normalizePath } from './seo.js';

const RouterContext = createContext(null);

export function RouterProvider({ initialPath, children }) {
  const [location, setLocation] = useState(() => {
    const path = initialPath || (typeof window !== 'undefined' ? window.location.pathname : '/');
    return { path: normalizePath(path), previousRoute: '/', languageSwitches: 0 };
  });

  const goTo = (next) => {
    setLocation((current) => {
      const from = splitPath(current.path);
      const to = splitPath(next);
      return {
        path: next,
        previousRoute: from.route === to.route ? current.previousRoute : from.route,
        languageSwitches: current.languageSwitches + (from.lang === to.lang ? 0 : 1),
      };
    });
    applyClientMeta(next);
  };

  useEffect(() => {
    const handlePopState = () => goTo(normalizePath(window.location.pathname));
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (to) => {
    const next = normalizePath(to);
    if (next === location.path) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const staysOnPage = splitPath(next).route === splitPath(location.path).route;
    window.history.pushState({}, '', next);
    goTo(next);
    if (!staysOnPage) window.scrollTo(0, 0);
  };

  return (
    <RouterContext.Provider value={{ ...location, ...splitPath(location.path), navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

// `to` is a route without a language prefix; links stay in the current language
// unless `lang` says otherwise.
export function Link({ to, lang, children, ...props }) {
  const { lang: currentLang, navigate } = useRouter();
  const href = localizePath(to, lang ?? currentLang);

  const handleClick = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    navigate(href);
  };

  return (
    <a href={href} lang={lang} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
