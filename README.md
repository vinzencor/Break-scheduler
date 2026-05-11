# Break Reminder App

## Overview
The Break Reminder App is a simple yet effective tool designed to help users manage their break times efficiently. With customizable break intervals and a sleek design, this app serves as a personal reminder to take breaks, promoting better productivity and well-being.

## Features
- **Customizable Break Settings**: Users can set their preferred break duration and intervals.
- **Mini Timer Widget**: A compact timer displayed on the screen, resembling a sticky note.
- **Fullscreen Break Overlay**: When the timer ends, a full-page overlay appears, reminding users to take a break.
- **Snooze and Extend Options**: Users can snooze the break or extend the timer directly from the overlay.
- **Circular Border Timer**: A visually appealing circular timer that decreases as the break time approaches.

## Project Structure
```
break-reminder-app
├── src
│   ├── main.ts                # Entry point of the application
│   ├── App.vue                # Main application component
│   ├── assets
│   │   └── styles.css         # Global styles for the application
│   ├── components
│   │   ├── BreakSetupForm.vue  # Component for setting break preferences
│   │   ├── MiniTimerWidget.vue  # Component for displaying the mini timer
│   │   ├── FullscreenBreakOverlay.vue # Component for the full-screen break overlay
│   │   ├── SnoozeExtendControls.vue   # Component for snooze and extend options
│   │   └── CircularBorderTimer.vue    # Component for the circular timer display
│   ├── composables
│   │   └── useBreakTimer.ts   # Composable for managing break timer logic
│   ├── stores
│   │   └── breakStore.ts      # Store for managing break-related state
│   └── types
│       └── index.ts           # Type definitions for the application
├── public
│   └── index.html             # Main HTML file
├── package.json                # Project dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── vite.config.ts             # Vite configuration for the project
└── README.md                  # Project documentation
```

## Installation
1. Clone the repository:
   ```
   git clone https://github.com/yourusername/break-reminder-app.git
   ```
2. Navigate to the project directory:
   ```
   cd break-reminder-app
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage
1. Start the development server:
   ```
   npm run dev
   ```
2. Open your browser and navigate to `http://localhost:3000` to access the app.

## Contributing
Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.