import { mount, shallow } from 'enzyme';
import React from 'react';
import renderer from 'react-test-renderer';

import { DefaultTheme } from '../../themes/default_theme';
import { ThemeProvider } from '../../themes/theme_provider';

const theme = new DefaultTheme();

export const mountWithTheme = (children: React.ReactElement<any>) =>
    mount(<ThemeProvider theme={theme}>{children}</ThemeProvider>);

export const renderWithTheme = (children: any) =>
    renderer.create(<ThemeProvider theme={theme}>{children}</ThemeProvider>).toJSON();

export const shallowWithTheme = (children: any) => shallow(<ThemeProvider theme={theme}>{children}</ThemeProvider>);
