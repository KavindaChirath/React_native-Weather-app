// Weather API Response Types (Open-Meteo API)

// Current weather data
export interface CurrentWeather {
  time: string;
  interval: number;
  temperature_2m: number;
  relative_humidity_2m: number;
  apparent_temperature: number;
  weather_code: number;
  wind_speed_10m: number;
  precipitation: number;
  cloud_cover: number;
}

// Current weather units
export interface CurrentUnits {
  time: string;
  interval: string;
  temperature_2m: string;
  relative_humidity_2m: string;
  apparent_temperature: string;
  weather_code: string;
  wind_speed_10m: string;
  precipitation: string;
  cloud_cover: string;
}

// Hourly weather data
export interface HourlyWeather {
  time: string[];
  temperature_2m: number[];
  relative_humidity_2m: number[];
  weather_code: number[];
  wind_speed_10m: number[];
}

// Hourly weather units
export interface HourlyUnits {
  time: string;
  temperature_2m: string;
  relative_humidity_2m: string;
  weather_code: string;
  wind_speed_10m: string;
}

// Daily weather data
export interface DailyWeather {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  sunrise: string[];
  sunset: string[];
}

// Daily weather units
export interface DailyUnits {
  time: string;
  weather_code: string;
  temperature_2m_max: string;
  temperature_2m_min: string;
  sunrise: string;
  sunset: string;
}

// Complete weather API response
export interface WeatherResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current_units?: CurrentUnits;
  current?: CurrentWeather;
  hourly_units?: HourlyUnits;
  hourly?: HourlyWeather;
  daily_units?: DailyUnits;
  daily?: DailyWeather;
}

// Processed weather data for UI display
export interface WeatherData {
  city: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  precipitation: number;
  cloudCover: number;
  weatherCode: number;
  weatherDescription: string;
  weatherIcon: string;
  timezone: string;
  lastUpdated: string;
}

// Hourly forecast item
export interface HourlyForecast {
  time: string;
  temperature: number;
  humidity: number;
  weatherCode: number;
  weatherIcon: string;
  windSpeed: number;
}

// Daily forecast item
export interface DailyForecast {
  date: string;
  dayOfWeek: string;
  weatherCode: number;
  weatherIcon: string;
  weatherDescription: string;
  maxTemperature: number;
  minTemperature: number;
  sunrise: string;
  sunset: string;
}

// City information
export interface City {
  name: string;
  latitude: number;
  longitude: number;
}

// API Error response
export interface WeatherError {
  error: boolean;
  reason: string;
  message?: string;
}

// App state types
export interface WeatherState {
  loading: boolean;
  error: string | null;
  currentWeather: WeatherData | null;
  hourlyForecast: HourlyForecast[];
  dailyForecast: DailyForecast[];
  selectedCity: City;
}

// Language preference
export type LanguageCode = 'en' | 'si' | 'ta';

// Theme mode
export type ThemeMode = 'light' | 'dark' | 'auto';
