import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter, useNavigate } from "react-router";
import Pages from "./Pages";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function Position({ history, match }) {
  const { tokenAddress } = match.params;
  return <button onClick={() => history.push("/Deposit/" + tokenAddress)}>Manage {tokenAddress}</button>;
}

function Deposit({ history, match }) {
  return <button onClick={() => history.replace("/")}>Deposit {match.params.tokenAddress}</button>;
}

function Landing() {
  const navigate = useNavigate();
  return <button onClick={() => navigate(-1)}>Back</button>;
}

const routes = [
  { path: "/", component: Landing, exact: true },
  { path: "/ManagePositions/:tokenAddress", component: Position, exact: false },
  { path: "/Deposit/:tokenAddress", component: Deposit, exact: false }
];

let container;
let root;

function visit(path) {
  container = document.createElement("div");
  root = createRoot(container);
  act(() => {
    root.render(
      <MemoryRouter initialEntries={[path]}>
        <Pages routes={routes} />
      </MemoryRouter>
    );
  });
}

afterEach(() => {
  act(() => root.unmount());
});

it("keeps the token address when opening a form and replaces the form on completion", () => {
  visit("/ManagePositions/example");
  expect(container.textContent).toBe("Manage example");
  act(() => container.querySelector("button").click());
  expect(container.textContent).toBe("Deposit example");
  act(() => container.querySelector("button").click());
  expect(container.textContent).toBe("Back");
  act(() => container.querySelector("button").click());
  expect(container.textContent).toBe("Manage example");
});

it("keeps a position open when a path continues after its address", () => {
  visit("/ManagePositions/example/details");
  expect(container.textContent).toBe("Manage example");
});

it("leaves an unknown URL unmatched", () => {
  visit("/missing");
  expect(container.textContent).toBe("");
});
