import React from "react";
import ReactDOM from "react-dom/client";
import BeanThere from "./BeanThere.jsx";
import "./index.css";

/*
 * window.storage shim
 * -------------------
 * The app was built against a host-provided `window.storage` key-value API
 * (get/set/delete/list, with a `shared` flag). That API does not exist on a
 * normal website, so this shim backs it with the browser's localStorage.
 *
 * IMPORTANT: this makes everything work PER-DEVICE only. "shared" data
 * (community posts, public ratings, username uniqueness) is NOT actually
 * shared between users here — each visitor sees only their own. Making those
 * features truly multi-user requires a real backend (see README).
 */
if (!window.storage) {
  const KEY = (k, shared) => `bt:${shared ? "shared" : "local"}:${k}`;

  window.storage = {
    async get(key, shared = false) {
      const raw = localStorage.getItem(KEY(key, shared));
      if (raw === null) return null;
      return { key, value: raw, shared };
    },
    async set(key, value, shared = false) {
      try {
        localStorage.setItem(KEY(key, shared), value);
        return { key, value, shared };
      } catch (e) {
        return null;
      }
    },
    async delete(key, shared = false) {
      localStorage.removeItem(KEY(key, shared));
      return { key, deleted: true, shared };
    },
    async list(prefix = "", shared = false) {
      const full = KEY(prefix, shared);
      const keys = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(full)) {
          // strip the "bt:scope:" prefix back off
          keys.push(k.slice(`bt:${shared ? "shared" : "local"}:`.length));
        }
      }
      return { keys, prefix, shared };
    },
  };
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BeanThere />
  </React.StrictMode>
);
