import { Box, Button, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material'
import React from 'react'
import InboxIcon from '@mui/icons-material/Inbox';
import { AccountBox, Article, Group, Home, Person, Settings, Storefront } from '@mui/icons-material';
export default function MyList({setmyMode,theme}) {
const myList = [
{ title: "Homepage", icon: <Home /> },
{ title: "Pages", icon: <Article /> },
{ title: "Groups", icon: <Group /> },
{ title: "Marketplace", icon: <Storefront /> },
{ title: "Friends", icon: <Person /> },
{ title: "Settings", icon: <Settings/> },
{ title: "Profile", icon: <AccountBox /> },
];
  return (
    <Box sx={{flexGrow:"1", display:{xs:"none",md:"block"}}} className="border">
    <List sx={{position:"fixed"}}>
      {myList.map((item) => {
        return(
  <ListItem key={item.title} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.title} />
            </ListItemButton>
          </ListItem>
        )
      }
      )}
      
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
    </List>
    </Box>
  )
}
