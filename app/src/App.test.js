import React from 'react';
import ReactDOM from 'react-dom';
import { act } from 'react-dom/test-utils';
import App from './App';

// Keep the initial render independent of wallet access, chart layout and remote data.
jest.mock('fortmatic', () => class {
  getProvider() { return {}; }
});
jest.mock('web3', () => class {
  utils = {};
  eth = { Contract: jest.fn(), getAccounts: () => new Promise(() => {}) };
});
jest.mock('react-apexcharts', () => () => null);

it('shows the token page before the wallet responds', () => {
  const request = jest.spyOn(window, 'fetch').mockReturnValue(new Promise(() => {}));
  const div = document.createElement('div');
  try {
    act(() => { ReactDOM.render(<App />, div); });
    expect(div.querySelector('main h5').textContent).toBe('Token detail');
    expect(request).toHaveBeenCalledTimes(1);
  } finally {
    act(() => { ReactDOM.unmountComponentAtNode(div); });
    request.mockRestore();
  }
});
