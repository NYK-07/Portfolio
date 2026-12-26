import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, NavLink, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import { site } from './config/siteConfig';
import Cursor from './components/Cursor';

const About = lazy(() => import('./pages/About'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetails = lazy(() => import('./pages/ProjectDetails'));
const Skills = lazy(() => import('./pages/Skills'));
const Contact = lazy(() => import('./pages/Contact'));
const files = { about: 'about.md', projects: 'projects/', skills: 'skills.json', contact: 'contact.sh' };
const sections = ['about', 'projects', 'skills', 'contact'];

export default function App() {
  const { pathname } = useLocation();
  const area = pathname.split('/')[1] || 'home';

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = area === 'home' ? `${site.name} | ${site.title} Portfolio` : `${site.name} | ${area}`;
  }, [pathname, area]);

  return (
    <div className={`app ${area}`}>
      <nav aria-label="Main">
        {area !== 'home' && <NavLink to="/" className="logo">{site.name}</NavLink>}
        {sections.map((s) => (
          <NavLink key={s} to={`/${s}`} className={`to-${s}`}>{s}<small aria-hidden="true">{files[s]}</small></NavLink>
        ))}
      </nav>
      <main key={pathname} className="page">
        <Suspense fallback={<p>Loading…</p>}>
          <Routes>
            <Route path="*" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetails />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Suspense>
      </main>
      <Cursor />
    </div>
  );
}
