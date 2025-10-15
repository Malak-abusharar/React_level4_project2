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
  const inputElement = useRef(null);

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

        <Button
        ref={inputElement}
          sx={{ marginLeft: "200px" }}
          variant="contained"
          onClick={() => {
            setisOpen(!isOpen);
          }}
        >
          Dashboard
        </Button>
        <Menu
          id="basic-menu"
          anchorEl={inputElement.current}
          open={isOpen}
          onClose={closeMenu}
          slotProps={{
            list: {
              "aria-labelledby": "basic-button",
            },
          }}
        >
          <MenuItem onClick={closeMenu}>Profile</MenuItem>
          <MenuItem onClick={closeMenu}>My account</MenuItem>
          <MenuItem onClick={closeMenu}>Logout</MenuItem>
        </Menu>
      </div>
    </ThemeProvider>
  );
}

export default App;
