import { mount } from 'enzyme';
import React from 'react';
import { Provider } from 'react-redux';
import configureMockStore from 'redux-mock-store';

import { MarketsDropdownContainer } from '../../../components/erc20/common/markets_dropdown';
import { DefaultTheme } from '../../../themes/default_theme';
import { ThemeProvider } from '../../../themes/theme_provider';

describe('Markets Dropdown', () => {
    it('renders the selected market from the store', () => {
        const store = configureMockStore([])({
            market: { baseToken: null, currencyPair: { base: 'zrx', quote: 'weth' }, markets: [] },
        });
        const wrapper = mount(
            <Provider store={store}>
                <ThemeProvider theme={new DefaultTheme()}>
                    <MarketsDropdownContainer />
                </ThemeProvider>
            </Provider>,
        );
        expect(wrapper.text()).toContain('ZRX/WETH');
        wrapper.unmount();
    });
});
