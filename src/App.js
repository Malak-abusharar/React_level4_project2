import {
  Button,
  createTheme,
  CssBaseline,
  Menu,
  MenuItem,
  ThemeProvider,
} from "@mui/material";
import Appbar from "components/Appbar";
import React, { useRef, useState } from "react";
import getDesignToken from "styles/MyTheme";

function App() {
  const [mode, setmyMode] = useState(
    localStorage.getItem("currentMode") === null
      ? "dark"
      : localStorage.getItem("currentMode") === "light"
      ? "light"
      : "dark"
  );
  const theme = React.useMemo(() => createTheme(getDesignToken(mode)), [mode]);
  const [isOpen, setisOpen] = useState(false);
  const closeMenu = () => {
    setisOpen(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="App">
        <Appbar/>
        <Button
          onClick={() => {
            localStorage.setItem(
              "currentMode",
              theme.palette.mode === "dark" ? "light" : "dark"
            );
            setmyMode(theme.palette.mode === "light" ? "dark" : "light");
          }}
          variant="text"
          color="primary"
        >
          change theme
        </Button>

  
      </div>
    </ThemeProvider>
  );
}

export default App;
