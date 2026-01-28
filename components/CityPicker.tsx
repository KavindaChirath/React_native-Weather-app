import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { CITIES, CityKey } from '@/utiles/constants';
import { City } from '@/utiles/types';

interface CityPickerProps {
  selectedCity: CityKey;
  onCityChange: (city: City) => void;
  label?: string;
}

export default function CityPicker({ selectedCity, onCityChange, label }: CityPickerProps) {
  const handleCityChange = (cityKey: CityKey) => {
    const city = CITIES[cityKey];
    onCityChange({
      name: city.name,
      latitude: city.latitude,
      longitude: city.longitude,
    });
  };

  // Convert CITIES object to array for mapping
  const cityEntries = Object.entries(CITIES) as [CityKey, typeof CITIES[CityKey]][];

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={selectedCity}
          onValueChange={(itemValue) => handleCityChange(itemValue as CityKey)}
          style={styles.picker}
          itemStyle={styles.pickerItem}
        >
          {cityEntries.map(([key, city]) => (
            <Picker.Item
              key={key}
              label={city.name}
              value={key}
            />
          ))}
        </Picker>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 10,
    paddingHorizontal: 4,
  },
  label: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
    color: '#1a1a1a',
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 16,
    backgroundColor: '#ffffff',
    overflow: 'hidden',
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  picker: {
    height: 56,
    width: '100%',
  },
  pickerItem: {
    fontSize: 17,
    height: 56,
  },
});
