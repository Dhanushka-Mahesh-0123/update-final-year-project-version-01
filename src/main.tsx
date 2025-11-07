import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router";
import { AuthProvider } from "./contexts/useAuth.tsx";
import { ThemeProvider } from "./contexts/ThemeContext.tsx";
import { AppWrapper } from "./components/common/PageMeta.tsx";

createRoot(document.getElementById("root")!).render(
  <AuthProvider>
    <BrowserRouter>
    <ThemeProvider>
      <AppWrapper>
      {/* <Router> */}
      <App />
      </AppWrapper>
    </ThemeProvider>
    </BrowserRouter>
  </AuthProvider>
);
