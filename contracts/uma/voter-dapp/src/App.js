import React, { useState } from "react";
import { drizzleReactHooks } from "@drizzle/react-plugin";
import "./App.css";
import Dashboard from "./Dashboard";
import DrizzleLogin from "./DrizzleLogin.js";
import { createTheme, ThemeProvider } from "@mui/material/styles";

function App() {
  const theme = createTheme({
    palette: {
      primary: {
        main: "#FF4A4A"
      },
      secondary: {
        main: "#272528"
      }
    },
    typography: {
      fontFamily: "Verdana"
    },
    components: {
      MuiTableHead: {
        styleOverrides: { root: { background: "#b2b7bf", fontWeight: "750" } }
      },
      MuiTable: {
        styleOverrides: { root: { background: "#e4e7ed" } }
      }
    }
  });

  const [drizzle, setDrizzle] = useState(null);

  if (drizzle) {
    return (
      <drizzleReactHooks.DrizzleProvider drizzle={drizzle}>
        <ThemeProvider theme={theme}>
          <Dashboard />
        </ThemeProvider>
      </drizzleReactHooks.DrizzleProvider>
    );
  } else {
    return (
      <ThemeProvider theme={theme}>
        <DrizzleLogin setParentDrizzle={setDrizzle} />
      </ThemeProvider>
    );
  }
}

export default App;
