# 🌍 GeoMate – Your AI-Powered Real-World Companion

GeoMate is an **AI-powered, agentic web application** that delivers **real-time, personalized, location-aware recommendations**.  
It uses the **Foursquare Places API** and conversational AI to understand user intent, apply contextual filters, and present results on an **interactive map interface** similar to Google Maps.

## 🚀 Features

- **Location Search** – Find nearby places like cafes, hospitals, coworking spaces.
- **Conversational Interface** – Natural language queries via chatbot.
- **Interactive Map** – Map view with clickable markers for place details.
- **Smart Filters** – Filter by open status, distance, category, and ratings.
- **Context Awareness** – Suggestions based on time, weather, and user preferences.

## 🛠 Tech Stack

**Frontend:**  
- React.js / TailwindCSS  
- Leaflet.js (map rendering)  

**Backend:**  
- Node.js + Express  
- MongoDB (for favorites, preferences, search history)  

**APIs Used:**  
- [Foursquare Places API](https://location.foursquare.com/developer/reference/place-search) – location data  
- [OpenWeatherMap API](https://openweathermap.org/api) – weather context  
- Gemini Pro API (for conversational AI)

## 📦 Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-username/geomate.git
cd geomate
````

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**
   Create a `.env` file in the root directory and add:

```env
FOURSQUARE_API_KEY=your_foursquare_api_key
OPENWEATHER_API_KEY=your_openweather_api_key
GEMINI_API_KEY=your_gemini_api_key
```

4. **Run the development server**

```bash
npm start
```

## 📍 Usage

1. Allow browser to **access your location**.
2. Type a search query (e.g., `coffee`, `hospital`, `coworking`) in the search bar.
3. View results as **map markers** and click for detailed place info.
4. Use filters to refine your search by distance, open status, or category.

## 📐 Methodology

1. **Intent Capture** – AI processes input to extract keywords and location parameters.
2. **Data Retrieval** – Foursquare API fetches nearby relevant places.
3. **Contextual Filtering** – Adjust results by time, weather, and preferences.
4. **Result Display** – Map + list view with clickable details.
5. **Agentic Learning** – Improves recommendations based on user patterns.

## 📄 License

This project is licensed under the MIT License – see the [LICENSE](LICENSE) file for details.

## 🙌 Acknowledgements

* [Foursquare Places API](https://location.foursquare.com/developer)
* [OpenWeatherMap API](https://openweathermap.org/api)
* [Leaflet.js](https://leafletjs.com/)
* [React.js](https://react.dev/)
