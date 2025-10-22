import { teal} from '@mui/material/colors';

const getDesignToken = (mode) => ({
    palette: {
      mode,
      ...(mode === "light"
        ? {
            // palette values for Light mode
            malak: {
              main: "#64748B",
            },
            favColor:{
               main: "rgb(247, 247, 247)",     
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