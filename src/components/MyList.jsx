import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Switch,
} from "@mui/material";
import React from "react";
import LightModeIcon from "@mui/icons-material/LightMode";
import {
  AccountBox,
  Article,
  DarkMode,
  Group,
  Home,
  Person,
  Settings,
  Storefront,
} from "@mui/icons-material";
export default function MyList({ setmyMode, theme, showList, setshowList }) {
  const myList = [
    { title: "Homepage", icon: <Home /> },
    { title: "Pages", icon: <Article /> },
    { title: "Groups", icon: <Group /> },
    { title: "Marketplace", icon: <Storefront /> },
    { title: "Friends", icon: <Person /> },
    { title: "Settings", icon: <Settings /> },
    { title: "Profile", icon: <AccountBox /> },
  ];
  return (
    <Box
      component="nav"
      className="myList"
      sx={{
        minWidth: "200px",
        flexGrow: "2",
        display: { xs: showList, md: "block" },
        bgcolor: theme.palette.favColor.main,
      }}
    >
      <List sx={{ position: "fixed" }}>
        {myList.map((item) => {
          return (
            <ListItem key={item.title} disablePadding>
              <ListItemButton>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.title} />
              </ListItemButton>
            </ListItem>
          );
        })}

        <ListItem>
          <ListItemIcon>
            {/* <DarkMode /> */}
            {theme.palette.mode === "dark" ? <DarkMode /> : <LightModeIcon />}
          </ListItemIcon>
          <ListItemText
            sx={{ textTransform: "capitalize" }}
            primary={theme.palette.mode}
          />
          <Switch
            edge="end"
            onChange={() => {
              localStorage.setItem(
                "currentMode",
                theme.palette.mode === "dark" ? "light" : "dark"
              );
              setmyMode(theme.palette.mode === "light" ? "dark" : "light");
            }}
            inputProps={{
              "aria-labelledby": "switch-list-label-wifi",
            }}
          />
        </ListItem>
      </List>
    </Box>
  );
}
