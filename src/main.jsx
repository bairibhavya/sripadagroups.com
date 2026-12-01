import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import Home from './pages/Home.jsx';
import Projects from './pages/Projects.jsx';
import Project from './pages/Project.jsx';
import Contact from './pages/Contact.jsx';
import initApp from './behavior/app.js';
import initExperience from './behavior/experience.js';
import initRefined from './behavior/refined.js';
import initPreferences from './behavior/preferences.js';

const pages = { home: Home, projects: Projects, project: Project, contact: Contact };
const mount = document.getElementById('root');
const Page = pages[mount.dataset.page];
const root = createRoot(mount);

// Keep the original DOM-based interaction engine intact. It must run only
// after React has committed the page, and in the original script order.
flushSync(() => root.render(<Page />));
initApp();
initExperience();
initRefined();
initPreferences();
