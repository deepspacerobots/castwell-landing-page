import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "path";

export default defineConfig({
  base: "/",
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        terms: resolve(__dirname, "terms.html"),
        privacy: resolve(__dirname, "privacy.html"),
        eula: resolve(__dirname, "eula.html"),
        confirmEmail: resolve(__dirname, "confirm-email.html"),
        updatePassword: resolve(__dirname, "update-password.html"),
        contact: resolve(__dirname, "contact.html"),
        deleteAccount: resolve(__dirname, "delete-account.html"),
        csae: resolve(__dirname, "csae.html"),
      },
    },
  },
});
