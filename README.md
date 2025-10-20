# Arrival Alert App

This is an Expo React Native application that provides arrival alerts for transportation services. The app helps users track their trips and receive notifications when they're approaching their destination.

## Project Structure

```
├── assets/                    # Static assets (images, fonts, icons)
│   ├── fonts/
│   ├── images/
│   └── icons/
├── components/                # Reusable UI elements
│   ├── common/                # Small, basic, and widely used components
│   │   ├── button.js
│   │   ├── toggle-switch.js
│   │   └── text-input.js
│   ├── trip-progress/         # Components related to the tracking bar
│   │   └── progress-bar.js
│   └── alert-setup/           # Components for setting alert type/sound
│       ├── alert-chooser.js   # For Distance/Time selection
│       └── ringtone-select.js
├── constants/                 # Global configuration values
│   ├── colors.js              # Design system colors
│   ├── layout.js              # Screen dimensions, padding, etc.
│   └── config.js              # App-wide settings (e.g., default alert distance)
├── context/                   # State management (if using Context API)
│   └── trip-context.js        # Manages trip state (destination, status, stats)
├── hooks/                     # Custom reusable React hooks
│   ├── use-location-tracking.js
│   └── use-alert-trigger.js
├── navigation/                # Navigation setup
│   └── app-navigator.js       # Stack/Tab navigation structure
├── screens/                   # Major view containers (aligned with navigation)
│   ├── map-screen.js          # The main view with Layer 0 (Map) and Layer 1 (Panel)
│   ├── favorites-screen.js    # Separate screen for managing saved stops
│   └── settings-screen.js     # For general app settings
├── services/                  # Non-UI logic (API calls, data handling)
│   ├── location-service.js    # Geolocation and distance calculations
│   └── search-service.js      # Logic for searching places
├── .gitignore
├── app.json                   # Expo configuration file
├── App.js                     # Main entry point (calls AppNavigator)
└── package.json
```

## Features

- Real-time location tracking
- Trip progress visualization
- Customizable alert settings (distance/time-based)
- Map integration for visual tracking
- Favorite stops management
- Settings for app preferences

## Getting Started

1. Clone the repository
2. Install dependencies with `npm install`
3. Run the app with:
   - `npm start` - Starts the Expo dev server
   - `npm run android` - Runs on Android device/simulator
   - `npm run ios` - Runs on iOS simulator (macOS only)
   - `npm run web` - Runs on web browser

## Expo Go

To run the app on your mobile device, install the Expo Go app from your device's app store and scan the QR code that appears when you run `npm start`.

## Contributing

This project follows a structured component architecture to ensure maintainability and scalability. All new features should be added following the existing architecture patterns.

## Project Specifications

### `components/`
---
* **`components/common/button.js`**: This component provides a styled, reusable button with clear text (e.g., "Start Trip" or "End Tracking"). Functionally, it accepts an `onPress` handler, standardizes the positive appearance, and may adjust styles for disabled states, ensuring high contrast and clarity.
* **`components/common/toggle-switch.js`**: A basic, reusable switch component used for binary options like **Vibrate ON/OFF**. Functionally, it manages its internal `ON/OFF` state and calls a parent function with the new status, prioritizing large size and high visibility for ease of use.
* **`components/common/text-input.js`**: A standardized input field component used for typing in the destination search, distance in meters, or time in minutes. Functionally, it handles input change events, includes clear labeling, and uses large, legible font to meet the clarity principle.
* **`components/trip-progress/progress-bar.js`**: This is the visual bar component for the **Tracking Mode** that shows the journey: **Start $\rightarrow$ Current Spot $\rightarrow$ Stop**. Functionally, it receives the total distance and distance traveled from the context, calculates the percentage, and visually renders the marker at the proportional position.
* **`components/alert-setup/alert-chooser.js`**: This component handles the crucial choice between the **Distance Alert** and the **Time Alert**. Functionally, it uses radio buttons or segmented control, ensuring only one input field is visible and active at a time, simplifying the setup process as requested.
* **`components/alert-setup/ringtone-select.js`**: This component presents a button that, when pressed, opens a simple selection mechanism (e.g., a modal or dropdown) to allow the user to choose their preferred **Ringtone** from a curated list of pleasant tones.

### `constants/`
---
* **`constants/colors.js`**: Defines the application's color palette, ensuring a high-contrast scheme is used for all text, icons, and interactive elements, and maintaining a calming, positive tone throughout the interface.
* **`constants/layout.js`**: Stores consistent values for padding, margin, font sizes, and screen dimensions, ensuring the interface is visually uniform and that critical elements like buttons and text are large and easy to read.
* **`constants/config.js`**: Stores application-wide settings such as default values (e.g., the initial default alert distance of `500m`), static list data (e.g., available ringtones), and any other non-style configuration.

### `context/`
---
* **`context/trip-context.js`**: Establishes the global state management for the trip. Functionally, it holds the destination object, the chosen alert preference (distance or time), the current trip status (Setup/Tracking), and the live statistics (**KM Remaining, Avg Speed, Time Taken**), making all data instantly available to all components.

### `hooks/`
---
* **`hooks/use-location-tracking.js`**: A custom hook responsible for communicating with the device's GPS hardware. Functionally, it continuously monitors the user's **Current Location**, calculates distance from the start, and updates the journey statistics within the `TripContext`.
* **`hooks/use-alert-trigger.js`**: A custom hook that contains the core logic for the alert system. Functionally, it subscribes to location updates, checks if the user's distance or estimated time matches the set alert threshold, and triggers the final alert (ringtone/vibration).

### `navigation/`
---
* **`navigation/app-navigator.js`**: Sets up the application's overall screen flow, primarily managing the stack between the main `MapScreen` and any secondary screens like `FavoritesScreen` or `SettingsScreen`.

### `screens/`
---
* **`screens/map-screen.js`**: The primary screen component that orchestrates the entire user experience. It renders **Layer 0 (Live Map)**, displays the **Recenter Button**, and conditionally renders **Layer 1 (Control Panel)**, which shifts between the **Setup Mode** and **Tracking Mode** based on the global trip state.
* **`screens/favorites-screen.js`**: A screen dedicated to displaying, editing, and deleting the user's **Saved Stops**. Functionally, it provides the persistent management interface for the data used by the **Quick Select** feature on the main map screen.
* **`screens/settings-screen.js`**: A view for controlling non-trip-related application settings, such as permissions, default alert values, or accessing information about the app.

### `services/`
---
* **`services/location-service.js`**: Contains utility functions for complex geographical computations. Functionally, this includes calculating the **distance between two points (in KM)** and providing the estimated time of arrival (**Time Remaining (EST)**) based on current average speed.
* **`services/search-service.js`**: Handles the interface with an external maps API or internal database for location lookups. Functionally, it executes the **Stop Finder** queries and sorts the results list by both **name relevance** and **closest distance** to the user.

### `App.js`
---
* **`App.js`**: The root component of the application. Functionally, it initializes the necessary context providers (like the `TripContext`), loads any necessary assets (fonts/icons), and mounts the `AppNavigator` to start the application's UI flow.