
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Detail from './pages/Detail';
import Owner from './pages/Owner';
import Art from './components/Art';
import { tattoos } from './data/tattoos';
import './styles/tokens.css';
import './styles/global.css';

const Full = () => <section className="detail"><h1>Gallery</h1><div className="grid">{tattoos.map(t => <Link key={t.slug} to={`/tattoos/${t.slug}`}><Art t={t} /><h3>{t.name}</h3></Link>)}</div></section>;

createRoot(document.getElementById('root')).render(
  <BrowserRouter><Layout><Routes>
    <Route path="/" element={<Home />} /><Route path="/tattoos/:slug" element={<Detail />} />
    <Route path="/owner" element={<Owner />} /><Route path="/gallery" element={<Full />} /><Route path="*" element={<Home />} />
  </Routes></Layout></BrowserRouter>);
