import {
  Box,
  createTheme,
  CssBaseline,
  Divider,
  Stack,
  ThemeProvider,
} from "@mui/material";
import AddPost from "components/AddPost";
import Appbar from "components/Appbar";
import MyList from "components/MyList";
import Posts from "components/Posts";
import RightBar from "components/RightBar";
import React, { useState } from "react";
import getDesignToken from "styles/MyTheme";

function App() {
  const [showList, setshowList] = useState("none");

  const [mode, setmyMode] = useState(
    localStorage.getItem("currentMode") === null
      ? "dark"
      : localStorage.getItem("currentMode") === "light"
      ? "light"
      : "dark"
  );
  const theme = React.useMemo(() => createTheme(getDesignToken(mode)), [mode]);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Appbar {...{ showList, setshowList }} />

      <Box className={theme.palette.mode}>
        <Stack
          divider={<Divider orientation="vertical" flexItem />}
          direction={"row"}
        >
          <MyList {...{ setmyMode, theme, setshowList, showList }} />

          <Posts />
          <RightBar theme={theme} />
        </Stack>
        <AddPost />
      </Box>
    </ThemeProvider>
  );
}

export default App;
