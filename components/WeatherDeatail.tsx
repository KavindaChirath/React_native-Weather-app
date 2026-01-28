import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { WeatherData, DailyForecast } from '@/utiles/types';
import { getWeatherInfo } from '@/utiles/constants';

interface WeatherDetailProps {
  weather: WeatherData;
  dailyForecast?: DailyForecast;
}

export default function WeatherDetail({ weather, dailyForecast }: WeatherDetailProps) {
  const weatherInfo = getWeatherInfo(weather.weatherCode);

  const formatTime = (timeString: string) => {
    const date = new Date(timeString);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* City Name */}
      <View style={styles.cityContainer}>
        <Text style={styles.cityName}>{weather.city}</Text>
        <Text style={styles.lastUpdated}>
          Updated: {new Date(weather.lastUpdated).toLocaleTimeString()}
        </Text>
      </View>

      {/* Main Weather Display */}
      <View style={styles.mainWeatherCard}>
        <Text style={styles.weatherIcon}>{weatherInfo.icon}</Text>
        <Text style={styles.weatherDescription}>{weatherInfo.description}</Text>
        <Text style={styles.temperature}>{Math.round(weather.temperature)}°</Text>
        <Text style={styles.feelsLike}>Feels like {Math.round(weather.feelsLike)}°</Text>
      </View>

      {/* Weather Details Grid */}
      <View style={styles.detailsGrid}>
        <View style={styles.detailCard}>
          <Text style={styles.detailIcon}>💨</Text>
          <Text style={styles.detailLabel}>Wind Speed</Text>
          <Text style={styles.detailValue}>{weather.windSpeed} km/h</Text>
        </View>

        <View style={styles.detailCard}>
          <Text style={styles.detailIcon}>💧</Text>
          <Text style={styles.detailLabel}>Humidity</Text>
          <Text style={styles.detailValue}>{weather.humidity}%</Text>
        </View>

        <View style={styles.detailCard}>
          <Text style={styles.detailIcon}>🌧️</Text>
          <Text style={styles.detailLabel}>Precipitation</Text>
          <Text style={styles.detailValue}>{weather.precipitation} mm</Text>
        </View>

        <View style={styles.detailCard}>
          <Text style={styles.detailIcon}>☁️</Text>
          <Text style={styles.detailLabel}>Cloud Cover</Text>
          <Text style={styles.detailValue}>{weather.cloudCover}%</Text>
        </View>
      </View>

      {/* Sunrise/Sunset Section */}
      {dailyForecast && (
        <View style={styles.sunCard}>
          <Text style={styles.sunCardTitle}>Sun Schedule</Text>
          <View style={styles.sunInfoContainer}>
            <View style={styles.sunInfo}>
              <Text style={styles.sunIcon}>🌅</Text>
              <View style={styles.sunDetails}>
                <Text style={styles.sunLabel}>Sunrise</Text>
                <Text style={styles.sunTime}>{formatTime(dailyForecast.sunrise)}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.sunInfo}>
              <Text style={styles.sunIcon}>🌇</Text>
              <View style={styles.sunDetails}>
                <Text style={styles.sunLabel}>Sunset</Text>
                <Text style={styles.sunTime}>{formatTime(dailyForecast.sunset)}</Text>
              </View>
            </View>
          </View>
        </View>
      )}

      {/* Additional Info */}
      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Timezone</Text>
          <Text style={styles.infoValue}>{weather.timezone}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
    paddingBottom: 16,
  },
  cityContainer: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 20,
    backgroundColor: 'transparent',
  },
  cityName: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 6,
  },
  lastUpdated: {
    fontSize: 15,
    color: '#666',
    fontWeight: '500',
  },
  mainWeatherCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginBottom: 24,
    borderRadius: 28,
    padding: 40,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 10,
  },
  weatherIcon: {
    fontSize: 140,
    marginBottom: 20,
  },
  weatherDescription: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2c2c2c',
    marginBottom: 20,
    textTransform: 'capitalize',
    letterSpacing: 0.5,
  },
  temperature: {
    fontSize: 80,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 10,
  },
  feelsLike: {
    fontSize: 20,
    color: '#666',
    fontWeight: '500',
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    marginBottom: 24,
    gap: 14,
  },
  detailCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 6,
  },
  detailIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  detailLabel: {
    fontSize: 15,
    color: '#666',
    marginBottom: 6,
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  sunCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginBottom: 24,
    borderRadius: 24,
    padding: 28,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 6,
  },
  sunCardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 24,
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  sunInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  sunInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  sunIcon: {
    fontSize: 40,
    marginRight: 12,
  },
  sunDetails: {
    alignItems: 'flex-start',
  },
  sunLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  sunTime: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  divider: {
    width: 1,
    height: 50,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 16,
  },
  infoCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 20,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 16,
    color: '#666',
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
  },
});
