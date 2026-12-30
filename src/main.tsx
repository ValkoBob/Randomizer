import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles.css';
import './themes/themes.css';
import './themes/art.css';
import './themes/elimination.css';
import './themes/scenes.css';
import './themes/wizard.css';
import './themes/rings.css';
import './themes/agent.css';
import './themes/mask.css';
import './themes/space.css';
import './themes/pirates.css';
import './themes/dino.css';
import './themes/matrix.css';
import './themes/chem.css';
import './themes/ninja.css';
import './themes/raven.css';
import './themes/coven.css';
import './themes/hunter.css';
import './themes/vigil.css';
import './themes/heroes.css';
import './themes/doom.css';
import './themes/dune.css';
import './themes/famous.css';

const root = document.getElementById('root');
if (!root) throw new Error('#root not found');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
