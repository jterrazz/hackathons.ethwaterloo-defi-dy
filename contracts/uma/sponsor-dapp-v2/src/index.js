import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./store/store";
import App from "./components/application";
import { Drizzle } from "@drizzle/store";
import { drizzleReactHooks } from "@drizzle/react-plugin";
import drizzleOptions from "drizzleOptions";

import "assets/scss/style.scss";

const drizzle = new Drizzle(drizzleOptions, store);

createRoot(document.getElementById("root")).render(
  <drizzleReactHooks.DrizzleProvider drizzle={drizzle}>
    <Provider store={store}>
      <Router>
        <App />
      </Router>
    </Provider>
  </drizzleReactHooks.DrizzleProvider>
);
