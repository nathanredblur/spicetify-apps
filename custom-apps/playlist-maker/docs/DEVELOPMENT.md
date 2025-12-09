# Playlist Maker - Development Guide

This guide documents how to set up, run, and develop the Playlist Maker custom app for Spicetify.

## Prerequisites

- **Node.js**: Ensure you have Node.js installed.
- **Spicetify CLI**: You need Spicetify installed and configured.
- **Spicetify Creator**: This project uses `spicetify-creator` to build the React/TypeScript code.

## Setup

1.  **Install Dependencies:**
    Navigate to the `custom-apps/playlist-maker` directory and run:
    ```bash
    npm install
    ```

2.  **Initialize the App:**
    To build the app and apply it to Spicetify in one go, run:
    ```bash
    npm run init
    ```
    This script runs `npm run build` followed by `npm run apply`.

## Available Scripts (`package.json`)

Here is a breakdown of the available commands and what they do:

- **`npm run build`**
    - **What it does:** Generates the Tailwind CSS and builds the app using `spicetify-creator`.
    - **When to use:** When you want to build the app for production or testing without watching for changes.

- **`npm run build-local`**
    - **What it does:** Builds the app and outputs it to a local `dist` directory with minification.
    - **When to use:** For checking the final build artifacts or if you need to manually copy the files somewhere.

- **`npm run watch`**
    - **What it does:** Runs `spicetify-creator` in watch mode. It will recompile the app whenever you modify a file.
    - **When to use:** During development. Keep this running in one terminal.

- **`npm run launch-watch`**
    - **What it does:** Runs `spicetify watch -a`. This tells Spicetify to watch for changes in the compiled extension/app and automatically reload Spotify.
    - **When to use:** During development. Run this in a *separate* terminal alongside `npm run watch` to see your changes locally in Spotify immediately.
    - **Note:** The official recommendation for custom apps is often `spicetify watch -la`, but this script uses `-a`. If it doesn't trigger updates, try running `spicetify watch -la` manually.

- **`npm run apply`**
    - **What it does:** Configures Spicetify to use `playlist-maker` as a custom app (`spicetify config custom_apps playlist-maker`) and then applies the changes (`spicetify apply`).
    - **When to use:** If you need to manually register the app with Spicetify.

- **`npm run unapply`**
    - **What it does:** Removes `playlist-maker` from the Spicetify configuration and reapplies.
    - **When to use:** To uninstall the app from your Spotify client.

- **`npm run lint`**
    - **What it does:** Runs TypeScript error checking (`tsc --noemit`) and ESLint.
    - **When to use:** To check for code quality issues.

- **`npm run format`**
    - **What it does:** Formats the source code using Prettier.
    - **When to use:** Before committing code to ensure consistent style.

- **`npm run generate-css`**
    - **What it does:** Compiles the Tailwind CSS file.
    - **When to use:** Usually invoked automatically by build scripts, but can be run manually to debug CSS generation.

## Development Workflow

1.  **Start the Compiler:**
    Open a terminal and run:
    ```bash
    npm run watch
    ```

2.  **Start Spicetify Watcher:**
    Open a second terminal and run:
    ```bash
    spicetify watch -la
    ```
    (Or `npm run launch-watch`, but `-la` is specific for local custom apps).

3.  **Code:**
    Make changes to files in `src/`. The compiler will rebuild, and Spicetify should reload the app in Spotify.

## Troubleshooting

- If changes aren't reflecting, check both the compiler terminal and the Spicetify watcher terminal for errors.

## Debugging

To debug the app using Chrome DevTools:

1.  Close Spotify completely.
2.  Open a terminal and run:
    ```bash
    spicetify enable-devtools
    ```
3.  Launch Spotify.
4.  Press `Cmd + Option + I` (macOS) or `Ctrl + Shift + I` (Windows/Linux) to open the DevTools.
    - You can inspect elements, check the console for errors, and debug network requests.
