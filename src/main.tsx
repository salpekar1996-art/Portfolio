import React from 'react'
import ReactDOM from 'react-dom/client'
import SiteLoader from "./app/components/SiteLoader"
import './styles/index.css'

async function loadApplication() {
  // Prepare the application and typography together without waiting on
  // below-the-fold images. The loader owns the sphere-to-grid reveal.
  let fontTimeout: ReturnType<typeof setTimeout> | undefined;
  const fontsReady = Promise.race([
    document.fonts.ready,
    new Promise<void>((resolve) => {
      fontTimeout = setTimeout(resolve, 4000);
    }),
  ]).finally(() => clearTimeout(fontTimeout));
  const [app] = await Promise.all([import("./app/App"), fontsReady]);
  return app;
}

function Bootstrap() {
  const [App, setApp] = React.useState<React.ComponentType | null>(null);
  const [complete, setComplete] = React.useState(false);
  const finish = React.useCallback(() => setComplete(true), []);

  React.useEffect(() => {
    let active = true;
    void loadApplication().then(({ default: Application }) => {
      if (active) setApp(() => Application);
    });
    return () => { active = false; };
  }, []);

  return (
    <>
      {App && (
        <div
          ref={(element) => { if (element) element.inert = !complete; }}
          aria-hidden={!complete}
        >
          <App />
        </div>
      )}
      {!complete && <SiteLoader ready={App !== null} onComplete={finish} />}
    </>
  );
}

// The preview can re-evaluate this entry point while retaining the DOM.
// Keep one React owner per container so reloads cannot create competing roots.
const container = document.getElementById('root') as (HTMLElement & {
  __portfolioReactRoot?: ReturnType<typeof ReactDOM.createRoot>;
}) | null;

if (!container) {
  throw new Error('The application root container was not found.');
}

const root = container.__portfolioReactRoot ??= ReactDOM.createRoot(container);

root.render(
  <React.StrictMode>
    <Bootstrap />
  </React.StrictMode>,
)
