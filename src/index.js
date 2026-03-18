import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Styles
import "./index.css";
import "@shopify/polaris/build/esm/styles.css";
import "bootstrap/dist/css/bootstrap.min.css";

// Providers
import { AppProvider as PolarisAppProvider } from "@shopify/polaris";
import en from "@shopify/polaris/locales/en.json";
import { Provider } from "react-redux";
import { HashRouter } from "react-router-dom";
import { store } from "./components/Redux/store/store";
import SocketProvider from "./components/Sokect-io/sokectProvider";
import ToastProvider from "./components/AlertModel/ToastProvider";

// 1. Service Worker - Only register if not in a 'preview' or 'frame' mode if needed
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/firebase-messaging-sw.js")
      .then((reg) => console.log("SW registered:", reg.scope))
      .catch((err) => console.error("SW failed:", err));
  });
}

/**
 * 2. Mount Logic
 * We wrap this in a function so that embed.js can trigger it
 * if the script loads before the DOM element is ready.
 */
const renderApp = () => {
  const container =
    document.getElementById("consultant-root") ||
    document.getElementById("root");

  if (!container) return;

  const root = ReactDOM.createRoot(container);

  root.render(
    <React.StrictMode>
      <PolarisAppProvider i18n={en}>
        <ToastProvider>
          <Provider store={store}>
            <SocketProvider>
              {/* Use HashRouter for embeds to avoid conflicts with BigCommerce URL routing */}
              <HashRouter>
                <App />
              </HashRouter>
            </SocketProvider>
          </Provider>
        </ToastProvider>
      </PolarisAppProvider>
    </React.StrictMode>,
  );
};

// Expose the function to the global window object for embed.js to call
window.mountReactApp = renderApp;

// Auto-run if the element already exists
if (
  document.getElementById("consultant-root") ||
  document.getElementById("root")
) {
  renderApp();
}

// 3. Error Overlay Hider (Development only)
if (process.env.NODE_ENV === "development") {
  const hideErrorOverlay = () => {
    const selectors = [
      "#react-error-overlay",
      'iframe[id*="webpack-dev-server"]',
      ".rendering-error-overlay",
    ];

    selectors.forEach((s) => {
      const el = document.querySelector(s);
      if (el) el.remove();
    });
  };

  const observer = new MutationObserver(hideErrorOverlay);
  observer.observe(document.body, { childList: true, subtree: true });
}
