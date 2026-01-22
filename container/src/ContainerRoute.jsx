import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import MicroFrontend from './MicroFrontend';

const ContainerRoute = ({ name, host }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const history = {
    push: (path) => navigate(path),
    replace: (path) => navigate(path, { replace: true }),
    location: location,
    listen: (callback) => {
      // Simple listener implementation
      return () => {};
    }
  };

  return <MicroFrontend name={name} host={host} history={history} />;
};

export default ContainerRoute;
