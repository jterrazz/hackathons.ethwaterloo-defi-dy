import React, { act } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

it("shows the connection button and waits for a user action", () => {
  const previous = window.ethereum;
  const previousAct = global.IS_REACT_ACT_ENVIRONMENT;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const enable = jest.fn();
  window.ethereum = { enable };
  const host = document.createElement("div");
  const root = createRoot(host);
  try {
    act(() => root.render(<App />));
    const button = host.querySelector("button");
    expect(button.textContent).toBe("Connect to Your Ethereum Wallet");
    expect(button.disabled).toBe(false);
    expect(enable).not.toHaveBeenCalled();
  } finally {
    act(() => root.unmount());
    if (previous === undefined) delete window.ethereum;
    else window.ethereum = previous;
    if (previousAct === undefined) delete global.IS_REACT_ACT_ENVIRONMENT;
    else global.IS_REACT_ACT_ENVIRONMENT = previousAct;
  }
  expect(host.childElementCount).toBe(0);
});
