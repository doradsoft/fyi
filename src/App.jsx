import { RouterProvider, useRouter } from './lib/router.jsx';
import { TypingProvider } from './lib/typing.jsx';
import { Layout } from './components/Layout.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { BioPage } from './pages/BioPage.jsx';
import { PortfolioPage } from './pages/PortfolioPage.jsx';
import { BlogIndexPage } from './pages/BlogIndexPage.jsx';
import { BlogPostPage } from './pages/BlogPostPage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';

function RouteView() {
  const { route } = useRouter();

  if (route === '/') return <HomePage />;
  if (route === '/bio/') return <BioPage />;
  if (route === '/portfolio/') return <PortfolioPage />;
  if (route === '/blog/') return <BlogIndexPage />;
  if (route.startsWith('/blog/')) {
    const slug = route.replace(/^\/blog\//, '').replace(/\/$/, '');
    return <BlogPostPage slug={slug} />;
  }
  return <NotFoundPage />;
}

export function App({ initialPath }) {
  return (
    <RouterProvider initialPath={initialPath}>
      <TypingProvider>
        <Layout>
          <RouteView />
        </Layout>
      </TypingProvider>
    </RouterProvider>
  );
}

export default App;
