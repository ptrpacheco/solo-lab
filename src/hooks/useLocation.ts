import * as Location from 'expo-location';
import { useState, useCallback } from 'react';

export const useLocation = () => {
  const [errorMsg, setErrorMsg] = useState('');
  const [longitude, setLongitude] = useState<number | null>(null);
  const [latitude, setLatitude] = useState<number | null>(null);
  const [locationName, setLocationName] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const getUserLocation = useCallback(async () => {
    setIsLoading(true);
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        setErrorMsg('Permissão à localização não garantida');
        setIsLoading(false);
        return false;
      }

      let { coords } = await Location.getCurrentPositionAsync();

      if (coords) {
        const { latitude, longitude } = coords;
        setLatitude(latitude);
        setLongitude(longitude);
        
        let response = await Location.reverseGeocodeAsync({
          latitude,
          longitude,
        });

        if (response && response[0]) {
          const { city, region } = response[0];
          setLocationName(`${city || ''}, ${region || ''}`.trim());
        }
        
        setIsLoading(false);
        return true;
      }
    } catch (error) {
      setErrorMsg('Erro ao obter localização');
      setIsLoading(false);
      return false;
    }
    setIsLoading(false);
    return false;
  }, []);

  return { latitude, longitude, locationName, errorMsg, isLoading, getUserLocation };
};