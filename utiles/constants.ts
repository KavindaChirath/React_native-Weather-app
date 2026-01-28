// City Coordinates (latitude & longitude)
export const CITIES = {
  colombo: {
    name: 'Colombo',
    latitude: 6.9271,
    longitude: 79.8612,
  },
  kandy: {
    name: 'Kandy',
    latitude: 7.2906,
    longitude: 80.6337,
  },
  galle: {
    name: 'Galle',
    latitude: 6.0535,
    longitude: 80.2210,
  },
  jaffna: {
    name: 'Jaffna',
    latitude: 9.6615,
    longitude: 80.0255,
  },
  trincomalee: {
    name: 'Trincomalee',
    latitude: 8.5874,
    longitude: 81.2152,
  },
  batticaloa: {
    name: 'Batticaloa',
    latitude: 7.7310,
    longitude: 81.6747,
  },
  anuradhapura: {
    name: 'Anuradhapura',
    latitude: 8.3114,
    longitude: 80.4037,
  },
  negombo: {
    name: 'Negombo',
    latitude: 7.2083,
    longitude: 79.8358,
  },
  nuwaraEliya: {
    name: 'Nuwara Eliya',
    latitude: 6.9497,
    longitude: 80.7891,
  },
  matara: {
    name: 'Matara',
    latitude: 5.9549,
    longitude: 80.5550,
  },
} as const;

export type CityKey = keyof typeof CITIES;

// Multi-language UI Labels
export const LABELS = {
  en: {
    appName: 'Weather App',
    selectCity: 'Select City',
    temperature: 'Temperature',
    feelsLike: 'Feels Like',
    humidity: 'Humidity',
    windSpeed: 'Wind Speed',
    pressure: 'Pressure',
    visibility: 'Visibility',
    uvIndex: 'UV Index',
    precipitation: 'Precipitation',
    cloudCover: 'Cloud Cover',
    sunrise: 'Sunrise',
    sunset: 'Sunset',
    loading: 'Loading...',
    error: 'Error fetching weather data',
    refresh: 'Refresh',
    today: 'Today',
    hourly: 'Hourly Forecast',
    daily: 'Daily Forecast',
    monday: 'Monday',
    tuesday: 'Tuesday',
    wednesday: 'Wednesday',
    thursday: 'Thursday',
    friday: 'Friday',
    saturday: 'Saturday',
    sunday: 'Sunday',
  },
  si: {
    appName: 'කාලගුණ යෙදුම',
    selectCity: 'නගරය තෝරන්න',
    temperature: 'උෂ්ණත්වය',
    feelsLike: 'දැනෙන උෂ්ණත්වය',
    humidity: 'ආර්ද්‍රතාවය',
    windSpeed: 'සුළං වේගය',
    pressure: 'පීඩනය',
    visibility: 'දෘශ්‍යතාව',
    uvIndex: 'UV දර්ශකය',
    precipitation: 'වර්ෂාපතනය',
    cloudCover: 'වලාකුළු ආවරණය',
    sunrise: 'හිරු උදාව',
    sunset: 'හිරු බැසීම',
    loading: 'පූරණය වෙමින්...',
    error: 'කාලගුණ දත්ත ලබා ගැනීමේ දෝෂයකි',
    refresh: 'නැවුම් කරන්න',
    today: 'අද',
    hourly: 'පැය අනුව පුරෝකථනය',
    daily: 'දෛනික පුරෝකථනය',
    monday: 'සඳුදා',
    tuesday: 'අඟහරුවාදා',
    wednesday: 'බදාදා',
    thursday: 'බ්‍රහස්පතින්දා',
    friday: 'සිකුරාදා',
    saturday: 'සෙනසුරාදා',
    sunday: 'ඉරිදා',
  },
  ta: {
    appName: 'வானிலை பயன்பாடு',
    selectCity: 'நகரத்தைத் தேர்ந்தெடுக்கவும்',
    temperature: 'வெப்பநிலை',
    feelsLike: 'உணரப்படும் வெப்பநிலை',
    humidity: 'ஈரப்பதம்',
    windSpeed: 'காற்றின் வேகம்',
    pressure: 'அழுத்தம்',
    visibility: 'தெரிவுநிலை',
    uvIndex: 'UV குறியீடு',
    precipitation: 'மழைப்பொழிவு',
    cloudCover: 'மேக மூடி',
    sunrise: 'சூரிய உதயம்',
    sunset: 'சூரிய அஸ்தமனம்',
    loading: 'ஏற்றுகிறது...',
    error: 'வானிலை தரவை பெறுவதில் பிழை',
    refresh: 'புதுப்பிக்கவும்',
    today: 'இன்று',
    hourly: 'மணிநேர முன்னறிவிப்பு',
    daily: 'தினசரி முன்னறிவிப்பு',
    monday: 'திங்கட்கிழமை',
    tuesday: 'செவ்வாய்க்கிழமை',
    wednesday: 'புதன்கிழமை',
    thursday: 'வியாழக்கிழமை',
    friday: 'வெள்ளிக்கிழமை',
    saturday: 'சனிக்கிழமை',
    sunday: 'ஞாயிற்றுக்கிழமை',
  },
} as const;

export type Language = keyof typeof LABELS;

// Weather Code Mappings (WMO Weather interpretation codes)
export const WEATHER_CODES = {
  0: {
    description: 'Clear sky',
    icon: '☀️',
    emoji: '☀️',
  },
  1: {
    description: 'Mainly clear',
    icon: '🌤️',
    emoji: '🌤️',
  },
  2: {
    description: 'Partly cloudy',
    icon: '⛅',
    emoji: '⛅',
  },
  3: {
    description: 'Overcast',
    icon: '☁️',
    emoji: '☁️',
  },
  45: {
    description: 'Fog',
    icon: '🌫️',
    emoji: '🌫️',
  },
  48: {
    description: 'Depositing rime fog',
    icon: '🌫️',
    emoji: '🌫️',
  },
  51: {
    description: 'Light drizzle',
    icon: '🌦️',
    emoji: '🌦️',
  },
  53: {
    description: 'Moderate drizzle',
    icon: '🌦️',
    emoji: '🌦️',
  },
  55: {
    description: 'Dense drizzle',
    icon: '🌧️',
    emoji: '🌧️',
  },
  56: {
    description: 'Light freezing drizzle',
    icon: '🌧️',
    emoji: '🌧️',
  },
  57: {
    description: 'Dense freezing drizzle',
    icon: '🌧️',
    emoji: '🌧️',
  },
  61: {
    description: 'Slight rain',
    icon: '🌧️',
    emoji: '🌧️',
  },
  63: {
    description: 'Moderate rain',
    icon: '🌧️',
    emoji: '🌧️',
  },
  65: {
    description: 'Heavy rain',
    icon: '🌧️',
    emoji: '🌧️',
  },
  66: {
    description: 'Light freezing rain',
    icon: '🌧️',
    emoji: '🌧️',
  },
  67: {
    description: 'Heavy freezing rain',
    icon: '🌧️',
    emoji: '🌧️',
  },
  71: {
    description: 'Slight snow fall',
    icon: '❄️',
    emoji: '❄️',
  },
  73: {
    description: 'Moderate snow fall',
    icon: '❄️',
    emoji: '❄️',
  },
  75: {
    description: 'Heavy snow fall',
    icon: '❄️',
    emoji: '❄️',
  },
  77: {
    description: 'Snow grains',
    icon: '❄️',
    emoji: '❄️',
  },
  80: {
    description: 'Slight rain showers',
    icon: '🌦️',
    emoji: '🌦️',
  },
  81: {
    description: 'Moderate rain showers',
    icon: '🌧️',
    emoji: '🌧️',
  },
  82: {
    description: 'Violent rain showers',
    icon: '⛈️',
    emoji: '⛈️',
  },
  85: {
    description: 'Slight snow showers',
    icon: '🌨️',
    emoji: '🌨️',
  },
  86: {
    description: 'Heavy snow showers',
    icon: '🌨️',
    emoji: '🌨️',
  },
  95: {
    description: 'Thunderstorm',
    icon: '⛈️',
    emoji: '⛈️',
  },
  96: {
    description: 'Thunderstorm with slight hail',
    icon: '⛈️',
    emoji: '⛈️',
  },
  99: {
    description: 'Thunderstorm with heavy hail',
    icon: '⛈️',
    emoji: '⛈️',
  },
} as const;

export type WeatherCode = keyof typeof WEATHER_CODES;

// Helper function to get weather info by code
export const getWeatherInfo = (code: number) => {
  return WEATHER_CODES[code as WeatherCode] || {
    description: 'Unknown',
    icon: '❓',
    emoji: '❓',
  };
};

// API Configuration
export const API_CONFIG = {
  baseUrl: 'https://api.open-meteo.com/v1/forecast',
  params: {
    hourly: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset',
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,precipitation,cloud_cover',
    timezone: 'auto',
  },
} as const;
