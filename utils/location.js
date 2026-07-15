import * as Location from 'expo-location';

// Fitur lokasi device untuk mendapatkan latitude & longitude [10 Point]
export const getCurrentLocation = async () => {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      return { success: false, message: 'Izin lokasi ditolak' };
    }

    const loc = await Location.getCurrentPositionAsync({});
    return {
      success: true,
      latitude: String(loc.coords.latitude),
      longitude: String(loc.coords.longitude),
    };
  } catch (error) {
    console.error('Location error:', error);
    return { success: false, message: 'Gagal mengambil lokasi: ' + error.message };
  }
};
