import React, { useMemo } from "react";
import { Route, Routes, useNavigate, useParams } from "react-router";

// The position screens and the transaction hooks read the old route props.
function Page({ component: Component }) {
  const params = useParams();
  const navigate = useNavigate();
  const history = useMemo(
    () => ({
      push: path => navigate(path),
      replace: path => navigate(path, { replace: true })
    }),
    [navigate]
  );
  return <Component match={{ params }} history={history} />;
}

export default function Pages({ routes, location }) {
  return (
    <Routes location={location}>
      {routes.map(({ path, exact, component }) => (
        <Route key={path} path={exact ? path : path + "/*"} element={<Page component={component} />} />
      ))}
      <Route path="*" element={null} />
    </Routes>
  );
}
