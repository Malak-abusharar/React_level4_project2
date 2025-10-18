import { teal} from '@mui/material/colors';

const getDesignToken = (mode) => ({
    palette: {
      mode,
      ...(mode === "light"
        ? {
            // palette values for Light mode
            malak: {
              main: "#647488",
            },
            favColor:{
              main:"rgb(193,193,193)"    ,    
              },
          }
        : {
            // palette values for dark mode
            malak: {
              main: teal[500],
            },
              favColor:{
              main: null,
            },
          }),
    },
});
export default getDesignToken;