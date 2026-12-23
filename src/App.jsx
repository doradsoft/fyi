import { RouterProvider, useRouter } from './lib/router.jsx';
import { MarkProvider } from './lib/mark.jsx';
import { Layout } from './components/Layout.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { BioPage } from './pages/BioPage.jsx';
import { PortfolioPage } from './pages/PortfolioPage.jsx';
import { BlogIndexPage } from './pages/BlogIndexPage.jsx';
import { BlogPostPage } from './pages/BlogPostPage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';

function RouteView() {
  const { path } = useRouter();

  if (path === '/') return <HomePage />;
  if (path === '/bio/') return <BioPage />;
  if (path === '/portfolio/') return <PortfolioPage />;
  if (path === '/blog/') return <BlogIndexPage />;
  if (path.startsWith('/blog/') && path !== '/blog/') {
    const slug = path.replace(/^\/blog\//, '').replace(/\/$/, '');
    return <BlogPostPage slug={slug} />;
  }
  return <NotFoundPage />;
}

export function App({ initialPath }) {
  return (
    <RouterProvider initialPath={initialPath}>
      <MarkProvider>
        <Layout>
          <RouteView />
        </Layout>
      </MarkProvider>
    </RouterProvider>
  );
}

export default App;
