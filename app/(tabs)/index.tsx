import React, { useState, useEffect } from 'react';
import { StyleSheet, ScrollView, View, ActivityIndicator, Text, TouchableOpacity } from 'react-native';
import CityPicker from '@/components/CityPicker';
import WeatherDetail from '@/components/WeatherDeatail';
import { CITIES, CityKey, API_CONFIG, getWeatherInfo } from '@/utiles/constants';
import { City, WeatherData, WeatherResponse, DailyForecast } from '@/utiles/types';

export default function HomeScreen() {
  const [selectedCityKey, setSelectedCityKey] = useState<CityKey>('colombo');
  const [selectedCity, setSelectedCity] = useState<City>(CITIES.colombo);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [dailyForecast, setDailyForecast] = useState<DailyForecast | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch weather data from Open-Meteo API
  const fetchWeatherData = async (city: City) => {
    setLoading(true);
    setError(null);

    try {
      // Construct API URL dynamically based on city's latitude and longitude
      const url = `${API_CONFIG.baseUrl}?latitude=${city.latitude}&longitude=${city.longitude}&current=${API_CONFIG.params.current}&hourly=${API_CONFIG.params.hourly}&daily=${API_CONFIG.params.daily}&timezone=${API_CONFIG.params.timezone}`;
      
      console.log('Fetching weather data for:', city.name);
      console.log('API URL:', url);

      // Use Fetch API to get data asynchronously with timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

      const response = await fetch(url, {
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      
      // Handle HTTP errors gracefully
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Weather service not found. Please try again later.');
        } else if (response.status === 500) {
          throw new Error('Weather service is temporarily unavailable.');
        } else if (response.status === 429) {
          throw new Error('Too many requests. Please wait a moment and try again.');
        } else {
          throw new Error(`Network error: ${response.status} - ${response.statusText}`);
        }
      }
      
      const data: WeatherResponse = await response.json();

      // Validate response data
      if (!data || typeof data !== 'object') {
        throw new Error('Invalid response from weather service');
      }

      // Process current weather data
      if (data.current) {
        const weatherInfo = getWeatherInfo(data.current.weather_code);
        const processedWeather: WeatherData = {
          city: city.name,
          temperature: data.current.temperature_2m,
          feelsLike: data.current.apparent_temperature,
          humidity: data.current.relative_humidity_2m,
          windSpeed: data.current.wind_speed_10m,
          precipitation: data.current.precipitation,
          cloudCover: data.current.cloud_cover,
          weatherCode: data.current.weather_code,
          weatherDescription: weatherInfo.description,
          weatherIcon: weatherInfo.icon,
          timezone: data.timezone,
          lastUpdated: data.current.time,
        };
        
        // Store the response data in weather state
        setWeatherData(processedWeather);
        console.log('Weather data updated successfully');
      } else {
        throw new Error('No current weather data available');
      }

      // Process today's forecast (first item in daily array)
      if (data.daily && data.daily.time.length > 0) {
        const weatherInfo = getWeatherInfo(data.daily.weather_code[0]);
        const today: DailyForecast = {
          date: data.daily.time[0],
          dayOfWeek: new Date(data.daily.time[0]).toLocaleDateString('en-US', { weekday: 'long' }),
          weatherCode: data.daily.weather_code[0],
          weatherIcon: weatherInfo.icon,
          weatherDescription: weatherInfo.description,
          maxTemperature: data.daily.temperature_2m_max[0],
          minTemperature: data.daily.temperature_2m_min[0],
          sunrise: data.daily.sunrise[0],
          sunset: data.daily.sunset[0],
        };
        setDailyForecast(today);
      }
    } catch (err) {
      // Handle errors gracefully and update UI accordingly
      let errorMessage = 'Failed to fetch weather data';
      
      if (err instanceof Error) {
        if (err.name === 'AbortError') {
          errorMessage = 'Request timeout. Please check your internet connection.';
        } else if (err.message.includes('fetch')) {
          errorMessage = 'Network error. Please check your internet connection.';
        } else {
          errorMessage = err.message;
        }
      }
      
      setError(errorMessage);
      setWeatherData(null);
      setDailyForecast(null);
      console.error('Error fetching weather data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Retry function for failed requests
  const handleRetry = () => {
    fetchWeatherData(selectedCity);
  };

  // Fetch weather when city changes
  useEffect(() => {
    fetchWeatherData(selectedCity);
  }, [selectedCity]);

  // Handle city selection change
  const handleCityChange = (city: City) => {
    setSelectedCity(city);
    // Find the city key for the picker
    const cityKey = Object.entries(CITIES).find(
      ([_, cityData]) => cityData.name === city.name
    )?.[0] as CityKey;
    if (cityKey) {
      setSelectedCityKey(cityKey);
    }
  };

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.appTitle}>Weather App</Text>
        <CityPicker
          selectedCity={selectedCityKey}
          onCityChange={handleCityChange}
          label="Select City"
        />
      </View>

      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Loading weather data...</Text>
        </View>
      )}

      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={styles.errorText}>{error}</Text>
          <Text style={styles.errorHint}>Please check your connection or try again</Text>
          <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
            <Text style={styles.retryButtonText}>🔄 Retry</Text>
          </TouchableOpacity>
        </View>
      )}

      {!loading && !error && weatherData && (
        <WeatherDetail 
          weather={weatherData} 
          dailyForecast={dailyForecast || undefined}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  contentContainer: {
    paddingBottom: 30,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 24,
    backgroundColor: '#ffffff',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 24,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 100,
    paddingHorizontal: 20,
  },
  loadingText: {
    marginTop: 20,
    fontSize: 18,
    color: '#666',
    fontWeight: '500',
  },
  errorContainer: {
    margin: 16,
    padding: 28,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 6,
  },
  errorIcon: {
    fontSize: 56,
    marginBottom: 16,
  },
  errorText: {
    fontSize: 17,
    color: '#d32f2f',
    textAlign: 'center',
    marginBottom: 10,
    fontWeight: '700',
  },
  errorHint: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 8,
    shadowColor: '#007AFF',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  retryButtonText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '700',
  },
});
