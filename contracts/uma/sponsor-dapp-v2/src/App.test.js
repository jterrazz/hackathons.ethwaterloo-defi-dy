import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./store/store";
import App from "./components/application";
import { Drizzle } from "@drizzle/store";
import { drizzleReactHooks } from "@drizzle/react-plugin";
import drizzleOptions from "drizzleOptions";

const drizzle = new Drizzle(drizzleOptions, store);

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

it("renders without crashing", () => {
  const div = document.createElement("div");
  const root = createRoot(div);
  act(() => {
    root.render(
      <drizzleReactHooks.DrizzleProvider drizzle={drizzle}>
        <Provider store={store}>
          <Router>
            <App />
          </Router>
        </Provider>
      </drizzleReactHooks.DrizzleProvider>
    );
  });
  act(() => root.unmount());
});
