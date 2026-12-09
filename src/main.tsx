import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { AntdConfigProvider } from "./providers/AntdConfigProvider.tsx";
import { ClerkProvider } from "./providers/ClerkProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <AntdConfigProvider>
    <ClerkProvider>
      <App />
    </ClerkProvider>
  </AntdConfigProvider>
);
