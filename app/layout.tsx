import React from 'react';
import { ThemeProvider } from 'styled-components';
import GlobalStyles from '../styles/globals.css';
import themes from '../styles/themes';

const Layout = ({ children }) => {
    return (
        <ThemeProvider theme={themes.light}> {/* Default theme */}
            <GlobalStyles />
            {children}
        </ThemeProvider>
    );
};

export default Layout;