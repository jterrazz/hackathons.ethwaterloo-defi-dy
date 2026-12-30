import isPropValid from '@emotion/is-prop-valid';
import React from 'react';
import { StyleSheetManager, ThemeProvider as StyledThemeProvider } from 'styled-components';

// Keep styling props on React components and filter them at the DOM boundary.
const shouldForwardProp = (prop: string, target: unknown): boolean => typeof target !== 'string' || isPropValid(prop);

export const ThemeProvider = (props: React.ComponentProps<typeof StyledThemeProvider>) => (
    <StyleSheetManager enableVendorPrefixes={true} shouldForwardProp={shouldForwardProp}>
        <StyledThemeProvider {...props} />
    </StyleSheetManager>
);
