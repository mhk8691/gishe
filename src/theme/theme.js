import { createTheme } from "@mui/material/styles";

// Design tokens derived from the reference site (Golchin Download)
export const colors = {
  bg: "#030303",
  surface: "#141821",
  surfaceAlt: "#1F2A3A",
  surfaceHover: "#2D303D",
  text: "#F9F9F9",
  textMuted: "#9aa0a6",
  primary: "#0950CD",
  primaryHover: "#0a5ce6",
  imdb: "#F5C518",
  gold: "#F5AD12",
  red: "#B32222",
  green: "#4CAF50",
  border: "#1f2229",
};

const theme = createTheme({
  direction: "rtl",
  palette: {
    mode: "dark",
    primary: {
      main: colors.primary,
      light: colors.primaryHover,
    },
    secondary: {
      main: colors.imdb,
      contrastText: "#000",
    },
    background: {
      default: colors.bg,
      paper: colors.surface,
    },
    text: {
      primary: colors.text,
      secondary: colors.textMuted,
    },
    divider: colors.border,
  },
  typography: {
    fontFamily: '"Vazirmatn", Tahoma, sans-serif',
    h1: { fontWeight: 800 },
    h2: { fontWeight: 800 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    button: { fontWeight: 600 },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: colors.bg,
          backgroundImage: "none",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          textTransform: "none",
          fontWeight: 600,
        },
        containedPrimary: {
          backgroundColor: colors.primary,
          "&:hover": { backgroundColor: colors.primaryHover },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: '"Vazirmatn", Tahoma, sans-serif',
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        size: "small",
      },
    },
  },
});

export default theme;
