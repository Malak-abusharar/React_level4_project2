import {
  Button,
  createTheme,
  CssBaseline,
  Divider,
  Menu,
  MenuItem,
  Stack,
  ThemeProvider,
  Typography,
} from "@mui/material";
import Appbar from "components/Appbar";
import MyList from "components/MyList";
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
      <Appbar />

      <Stack direction={"row"}>
        {/* <MyList setmyMode={setmyMode} theme={theme}/> */}
        <MyList
        {...{setmyMode, theme}}/>
        <Typography sx={{flexGrow:"10"}} className="border" variant="h6">
          box2
        </Typography>
        <Typography sx={{flexGrow:"2"}} className="border" variant="h6">
          box3
        </Typography>
      </Stack>



    </ThemeProvider>
  );
}

export default App;
