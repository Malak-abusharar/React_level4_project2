import {
  Button,
  createTheme,
  CssBaseline,
  Divider,
  Menu,
  MenuItem,
  Stack,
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
  <br/>
  <br/>
  <br/>

<Stack
divider={<Divider orientation="vertical" flexItem />}
className="border" spacing={5} direction="row">
  <Button sx={{textTransform:"none"}} variant="contained">Child 1</Button>
  <Button variant="contained">Child 2</Button>
  <Button variant="contained">Child 3</Button>
</Stack>

    </ThemeProvider>
  );
}

export default App;
