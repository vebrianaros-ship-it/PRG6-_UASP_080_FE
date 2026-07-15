import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { API_BASE_URL } from '../services/api';

export default function TrackerDetailScreen({ route }) {
  const { item } = route.params;

  return (
    <View style={styles.container}>
      {item.fotoUser ? (
        <Image source={{ uri: `${API_BASE_URL}${item.fotoUser}` }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.noImage]}>
          <Text style={{ color: '#888' }}>Tidak ada foto</Text>
        </View>
      )}

      <Text style={styles.label}>ID Foto</Text>
      <Text style={styles.value}>{item.idTrs}</Text>

      <Text style={styles.label}>ID User</Text>
      <Text style={styles.value}>{item.idUser}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  image: { width: '100%', height: 260, borderRadius: 12, backgroundColor: '#eee' },
  noImage: { justifyContent: 'center', alignItems: 'center' },
  label: { fontWeight: '600', marginTop: 16, color: '#555' },
  value: { fontSize: 16, marginTop: 2, color: '#2c3e50' },
});
