# Weather Application

## Introduction

The Weather Application is a web-based application developed using React. It allows users to check the current weather information of different cities using the OpenWeatherMap API. Users can select a city, view its temperature, and switch between Celsius and Fahrenheit.

The application also includes Home, About, and Contact pages for easy navigation and additional information.

## Features

- View current weather information.
- Select different cities using a dropdown menu.
- Switch between Celsius and Fahrenheit.
- Save the selected temperature unit using Local Storage.
- Navigate between Home, About, and Contact pages.
- Submit a contact form with name, email, phone number, and message.

## Technologies Used

- **React** – Building the user interface.
- **Vite** – Development and build tool.
- **JavaScript** – Application functionality.
- **React Router** – Navigation between pages.
- **Axios** – Making API requests.
- **OpenWeatherMap API** – Retrieving weather information.
- **Local Storage** – Saving the selected temperature unit.
- **HTML and CSS** – Structuring and styling the application.

## Project Structure

```text
weather-app/
│
├── public/
├── src/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Navbar.jsx
│   ├── App.jsx
│   └── App.css
│
├── index.html
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation and Setup

Follow these steps to run the application on your local computer.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Folder

```bash
cd weather-app
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure the API Key

Create a `.env` file in the root directory and add your OpenWeatherMap API key:

```env
VITE_WEATHER_API_KEY=your_api_key
```

### 5. Run the Application

```bash
npm run dev
```

Open the local development URL displayed in the terminal to access the application.

## API Integration

This application uses the OpenWeatherMap Current Weather API to retrieve weather information based on the selected city.

API Documentation: https://openweathermap.org/api

## Application Pages

**Home Page:** Allows users to select a city, view its current temperature, and switch between Celsius and Fahrenheit.

**About Page:** Provides an introduction to the application and information about the technologies used.

**Contact Page:** Provides a form where users can enter their details and submit a message.

## Author

Pratik Bhandari
