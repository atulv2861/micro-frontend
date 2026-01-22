import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import MicroFrontend from './MicroFrontend.jsx';

const ContainerRoute = ({ name, host }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const history = {
    push: (path) => {
      // If path is relative, make it absolute within app-c context
      if (path.startsWith('/app-c/')) {
        navigate(path);
      } else if (path.startsWith('/')) {
        navigate(`/app-c${path}`);
      } else {
        navigate(`/app-c/${path}`);
      }
    },
    replace: (path) => {
      if (path.startsWith('/app-c/')) {
        navigate(path, { replace: true });
      } else if (path.startsWith('/')) {
        navigate(`/app-c${path}`, { replace: true });
      } else {
        navigate(`/app-c/${path}`, { replace: true });
      }
    },
    location: location,
    listen: (callback) => {
      return () => {};
    }
  };

  return <MicroFrontend name={name} host={host} history={history} />;
};

export default ContainerRoute;
