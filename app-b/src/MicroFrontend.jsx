import React, { useEffect, useRef } from 'react';

const MicroFrontend = ({ name, host, history }) => {
  const scriptRef = useRef(null);
  const [error, setError] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  useEffect(() => {
    const scriptId = `micro-frontend-script-${name}`;
    
    const renderMicroFrontend = () => {
      const functionName = name.split('-').map(part => 
        part.charAt(0).toUpperCase() + part.slice(1)
      ).join('');
      const mountFunction = window[`render${functionName}`];
      
      if (mountFunction) {
        mountFunction(`${name}-container`, history);
        setLoading(false);
      } else {
        setError(`Mount function not found for ${name} (looking for render${functionName})`);
        setLoading(false);
      }
    };

    if (document.getElementById(scriptId)) {
      renderMicroFrontend();
      return;
    }

    fetch(`${host}/asset-manifest.json`)
      .then((res) => res.json())
      .then((manifest) => {
        const script = document.createElement('script');
        script.id = scriptId;
        script.crossOrigin = 'anonymous';
        let mainJs = null;
        if (manifest['main.js']) {
          mainJs = manifest['main.js'];
        } else if (manifest.files && manifest.files['main.js']) {
          mainJs = manifest.files['main.js'];
        } else if (manifest.files) {
          const jsFile = Object.values(manifest.files).find(file => 
            typeof file === 'string' && file.endsWith('.js')
          );
          if (jsFile) mainJs = jsFile;
        }
        
        if (!mainJs) {
          const allFiles = Object.values(manifest.files || manifest || {});
          mainJs = allFiles.find(file => 
            typeof file === 'string' && (file.includes('main') || file.includes('bundle')) && file.endsWith('.js')
          ) || '/bundle.js';
        }
        
        script.src = mainJs.startsWith('http') ? mainJs : `${host}${mainJs}`;
        script.onload = () => {
          renderMicroFrontend();
        };
        script.onerror = () => {
          setError(`Failed to load script for ${name} from ${script.src}`);
          setLoading(false);
        };
        document.head.appendChild(script);
        scriptRef.current = script;
      })
      .catch((err) => {
        setError(`Failed to fetch manifest for ${name}: ${err.message}`);
        setLoading(false);
      });

    return () => {
      const functionName = name.split('-').map(part => 
        part.charAt(0).toUpperCase() + part.slice(1)
      ).join('');
      const unmountFunction = window[`unmount${functionName}`];
      if (unmountFunction) {
        unmountFunction(`${name}-container`);
      }
      if (scriptRef.current) {
        scriptRef.current.remove();
      }
    };
  }, [name, host, history]);

  if (error) {
    return <div style={{ padding: '2rem', color: 'red', textAlign: 'center' }}>Error: {error}</div>;
  }

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading {name}...</div>;
  }

  return (
    <div style={{ width: '100%', marginTop: '1rem' }}>
      <div id={`${name}-container`} />
    </div>
  );
};

export default MicroFrontend;
