import { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Collection from './components/Collection';
import Editorial from './components/Editorial';
import Contact from './components/Contact';
import Rule from './components/Rule';
import StudyPage from './pages/StudyPage';
import { studies } from './data/studies';
import { useHash } from './hooks';
export default function App() {
  const h = useHash();
  const study = studies.find(s => s.slug === h);
  useEffect(() => {
    if (study) window.scrollTo(0, 0);
    else if (h) document.getElementById(h)?.scrollIntoView();
  }, [h, study]);
  return (
    <>
      <Header active={study ? 'collection' : h || 'home'} />
      <main>{study ? <StudyPage study={study} /> : <><Hero /><About /><Collection /><Editorial /><Contact /></>}</main>
      <footer className="border-t border-ouro py-9 text-center">
        <div className="wrap"><Rule /><p className="font-body text-xl italic text-champagne">“Elegance is timeless. Innovation is eternal.”</p></div>
      </footer>
    </>
  );
}
