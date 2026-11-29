import React, { useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CursorGlow from './components/CursorGlow';
import CaseStudy from './components/CaseStudy';
import { caseStudies } from './data/caseStudies';
import { metaFor } from './seo';
import { useRememberedScroll } from './listMemory';

const Home = () => {
  const { hash, key } = useLocation();
  // Coming back from a case study or /projects: the remembered position wins over the #section.
  const restored = useRememberedScroll();
  const restoredKey = useRef(restored ? key : null);

  // Arriving from /projects with /#section: scroll once the section exists.
  useEffect(() => {
    if (hash && restoredKey.current !== key) {
      setTimeout(() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      }, 50);
    }
  }, [hash, key]);

  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
    </>
  );
};

const AllProjects = () => {
  const restored = useRememberedScroll();
  useEffect(() => {
    if (!restored) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [restored]);
  return <Projects isFullPage />;
};

const setMetaContent = (selector, value) => {
  document.querySelector(selector)?.setAttribute('content', value);
};

// Keep title, descriptions and canonical URL aligned during client-side navigation.
const useRouteMeta = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = metaFor(pathname);
    document.title = meta.title;
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', meta.url);
    setMetaContent('meta[property="og:url"]', meta.url);
    setMetaContent('meta[name="title"]', meta.title);
    setMetaContent('meta[name="description"]', meta.description);
    setMetaContent('meta[property="og:title"]', meta.title);
    setMetaContent('meta[property="og:description"]', meta.description);
    setMetaContent('meta[name="twitter:title"]', meta.title);
    setMetaContent('meta[name="twitter:description"]', meta.description);
  }, [pathname]);
};

// Smooth-scroll only for clicked in-page links; keyboard focus moves stay instant.
const useSmoothHashLinks = () => {
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
      const el = document.getElementById(a.getAttribute('href').slice(1));
      if (!el) return;
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      if (el.tabIndex === -1) el.focus({ preventScroll: true });
      history.pushState(null, '', a.getAttribute('href'));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
};

function App() {
  useRouteMeta();
  useSmoothHashLinks();
  return (
    <div className="flex min-h-screen flex-col">
      <CursorGlow />
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-grow outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<AllProjects />} />
          {caseStudies.map((study) => (
            <Route key={study.slug} path={`/projects/${study.slug}`} element={<CaseStudy study={study} />} />
          ))}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
