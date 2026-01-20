import { View, Text, ActivityIndicator, Platform } from 'react-native';
import { useState } from 'react';

type StaticMapImageProps = {
  latitude: number;
  longitude: number;
  name: string;
};

export default function StaticMapImage({ latitude, longitude, name }: StaticMapImageProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [mapReady, setMapReady] = useState(false);

  const hasValidCoordinates =
    latitude &&
    longitude &&
    !isNaN(latitude) &&
    !isNaN(longitude) &&
    latitude !== 0 &&
    longitude !== 0;

  if (!hasValidCoordinates) {
    return (
      <View
        className="overflow-hidden rounded-lg border-2 border-gray-50 bg-gray-100 shadow-lg"
        style={{ height: 180, width: '100%' }}>
        <View className="flex h-full items-center justify-center px-4">
          <Text className="text-center font-poppins-regular text-xs text-gray-600">
            Coordenadas inválidas
          </Text>
          <Text className="mt-1 font-poppins-light text-xs text-gray-400">
            Configure a localização do sensor
          </Text>
        </View>
      </View>
    );
  }

  const region = {
    latitude: Number(latitude),
    longitude: Number(longitude),
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  };

  let MapView: any;
  let Marker: any;
  let PROVIDER_GOOGLE: any;

  try {
    const maps = require('react-native-maps');
    MapView = maps.default;
    Marker = maps.Marker;
    PROVIDER_GOOGLE = maps.PROVIDER_GOOGLE;
  } catch (err) {
    console.error('MapView não disponível:', err);
  }

  if (!MapView || error) {
    return (
      <View
        className="overflow-hidden rounded-lg border-2 border-gray-50 bg-gray-100 shadow-lg"
        style={{ height: 180, width: '100%' }}>
        <View className="flex h-full items-center justify-center px-4">
          <Text className="text-center font-poppins-regular text-xs text-gray-600">
            Latitude: {latitude.toFixed(6)}, Longitude: {longitude.toFixed(6)}
          </Text>
          <Text className="mt-1 font-poppins-light text-xs text-gray-400">Mapa indisponível</Text>
        </View>
      </View>
    );
  }

  return (
    <View
      className="overflow-hidden rounded-lg border-2 border-gray-50 bg-gray-100 shadow-lg"
      style={{ height: 180, width: '100%' }}>
      {(loading || !mapReady) && (
        <View className="absolute inset-0 z-10 flex items-center justify-center bg-gray-50">
          <ActivityIndicator size={36} color="white" />
        </View>
      )}

      <MapView
        provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
        style={{ flex: 1, width: '100%', height: '100%' }}
        initialRegion={region}
        region={region}
        onMapReady={() => {
          setLoading(false);
          setMapReady(true);
        }}
        onMapLoaded={() => {
          setLoading(false);
          setMapReady(true);
        }}
        onError={(e: any) => {
          setError(true);
          setLoading(false);
        }}
        scrollEnabled={false}
        zoomEnabled={false}
        pitchEnabled={false}
        rotateEnabled={false}
        showsUserLocation={false}
        showsMyLocationButton={false}
        showsCompass={false}
        showsScale={false}
        showsBuildings={true}
        showsTraffic={false}
        showsIndoors={false}
        loadingEnabled={true}
        loadingIndicatorColor="#317A1A"
        loadingBackgroundColor="#f3f4f6"
        mapType="standard"
        minZoomLevel={10}
        maxZoomLevel={18}>
        {mapReady && (
          <Marker
            coordinate={{
              latitude: Number(latitude),
              longitude: Number(longitude),
            }}
            title={name}
          />
        )}
      </MapView>
    </View>
  );
}
