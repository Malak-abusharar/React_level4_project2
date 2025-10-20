import {
  Box,
  createTheme,
  CssBaseline,
  Stack,
  ThemeProvider,
  Typography,
} from "@mui/material";
import Appbar from "components/Appbar";
import MyList from "components/MyList";
import Posts from "components/Posts";
import RightBar from "components/RightBar";
import React, { useState } from "react";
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

<Box className={theme.palette.mode}>
        <Stack direction={"row"}>
          <MyList
          {...{setmyMode, theme}}/>

          <Posts/>
          {/* <Typography sx={{flexGrow:"2"}} className="border" variant="h6">
            box3
          </Typography> */}
          <RightBar theme={theme}/>
        </Stack>
</Box>



    </ThemeProvider>
  );
}

export default App;
