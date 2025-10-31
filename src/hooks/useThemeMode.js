import { useContext } from "react";
import { ThemeModeContext } from "../context/themeContext";

const useThemeMode = () => useContext(ThemeModeContext);

export default useThemeMode;
