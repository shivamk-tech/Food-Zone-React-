# Foody Zone

A responsive food menu application built with React and Tailwind CSS. This project allows users to browse food items by category and search for specific dishes in real-time.

## Features

- **Categorized Menu:** Browse food items filtered by specific meal times:
  - **All:** View the complete menu.
  - **Breakfast:** Filter for morning meals.
  - **Lunch:** Filter for midday meals.
  - **Dinner:** Filter for evening meals.
- **Real-time Search:** Instantly filter food items by name across any category using the search bar in the navigation.
- **Responsive Design:** A modern, fully responsive layout that adapts to mobile and desktop screens, featuring glassmorphism effects.
- **State Management:** Utilizes React Context API (`FoodContext`) to efficiently manage and distribute food data throughout the application.
- **Client-side Routing:** Implements `react-router-dom` for seamless, single-page navigation between categories without reloading.

## Tech Stack

- **Frontend Library:** React.js
- **Styling:** Tailwind CSS
- **Routing:** React Router DOM
- **State Management:** React Context API

## Installation and Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   ```

2. **Navigate to the project directory:**
   ```bash
   cd 14-Food-website
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```