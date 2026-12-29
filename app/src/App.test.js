// Keep the initial render independent of wallet access, chart layout and remote data.
jest.mock('fortmatic', () => class {
  getProvider() { return {}; }
});
jest.mock('web3', () => class {
  utils = {};
  eth = { Contract: jest.fn(), getAccounts: () => new Promise(() => {}) };
});
jest.mock('react-apexcharts', () => () => null);

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

it.each(['/', '/history/one'])('shows the token page at %s before the wallet responds', path => {
  // Home requests graph data once per module load, as it would on a fresh page.
  jest.resetModules();
  const React = require('react');
  const { act } = React;
  const { createRoot } = require('react-dom/client');
  const App = require('./App').default;
  const previous = window.location.href;
  window.history.replaceState(null, '', path);
  const request = jest.spyOn(window, 'fetch').mockReturnValue(new Promise(() => {}));
  const div = document.createElement('div');
  const root = createRoot(div);
  try {
    act(() => { root.render(<App />); });
    expect(div.querySelector('main h5').textContent).toBe('Token detail');
    expect(request).toHaveBeenCalledTimes(1);
    expect(window.location.pathname).toBe(path);
  } finally {
    act(() => { root.unmount(); });
    request.mockRestore();
    window.history.replaceState(null, '', previous);
  }
});
