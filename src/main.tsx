import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Provider } from "react-redux";
import { store } from "./store/Store.tsx";
import { setTheme } from "./features/ThemeSlice.tsx";
import { applyTheme, getInitialTheme } from "./libs/theme.ts";

const initialTheme = getInitialTheme();
applyTheme(initialTheme);
store.dispatch(setTheme(initialTheme));

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <App />
  </Provider>
);
