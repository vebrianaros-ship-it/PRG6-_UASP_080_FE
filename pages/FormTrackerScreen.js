import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { createDeMoment } from '../services/api';
import { getCurrentLocation } from '../utils/location';

export default function FormDeMomentScreen({ navigation }) {
  const [idUser, setidUser] = useState('');
  const [longLoc, setLongLoc] = useState('');
  const [latLoc, setLatLoc] = useState('');
  
  const [loadingLoc, setLoadingLoc] = useState(false);
  const [saving, setSaving] = useState(false);

  const ambilLokasiSaatIni = async () => {
    setLoadingLoc(true);
    const result = await getCurrentLocation();
    setLoadingLoc(false);

    if (!result.success) {
      Alert.alert('Gagal', result.message);
      return;
    }
    setLatLoc(result.latitude);
    setLongLoc(result.longitude);
  };

  // Fungsi Create DeMoment [5 Point] - upload foto ke server
  const handleSubmit = async () => {
    if (!idUser || !longLoc || !latLoc ) {
      Alert.alert('Validasi', 'Semua field wajib diisi.');
      return;
    }

    setSaving(true);
    const payload = { idUser, latLoc, longLoc };
    const response = await createDeMoment(payload);
    setSaving(false);

    if (response.status === 201) {
      Alert.alert('Sukses', response.message);
      navigation.goBack();
    } else {
      Alert.alert('Error', response.message || 'Terjadi kesalahan');
    }
  };


  return (
    <View style={styles.container}>
      
      <Text style={styles.label}>ID User (harus sudah ada di User)</Text>
      <TextInput style={styles.input} value={idUser} onChangeText={setidUser} placeholder="cth: 1" />

      <Text style={styles.label}>Latitude</Text>
      <TextInput style={styles.input} value={latLoc} onChangeText={setLatLoc} placeholder="cth: -6.200000" keyboardType="numeric" />

      <Text style={styles.label}>Longitude</Text>
      <TextInput style={styles.input} value={longLoc} onChangeText={setLongLoc} placeholder="cth: 106.816666" keyboardType="numeric" />

<TouchableOpacity style={styles.locButton} onPress={ambilLokasiSaatIni} disabled={loadingLoc}>
        <Text style={styles.locButtonText}>
          {loadingLoc ? 'Mengambil lokasi...' : '📍 Gunakan Lokasi Saat Ini'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit} disabled={saving}>
        <Text style={styles.submitButtonText}>{saving ? 'Menyimpan...' : 'Simpan'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  label: { fontWeight: '600', marginTop: 12, marginBottom: 4, color: '#2c3e50' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, backgroundColor: '#fff' },
  cameraButton: { backgroundColor: '#0ea5e9', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 20 },
  cameraButtonText: { color: '#fff', fontWeight: '600' },
  disabled: { backgroundColor: '#eee', color: '#888' },
  preview: { width: '100%', height: 220, borderRadius: 10, marginTop: 16 },
  locButton: { backgroundColor: '#0ea5e9', padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 16 },
  locButtonText: { color: '#fff', fontWeight: '600' },
  submitButton: { backgroundColor: '#2563eb', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 24 },
  submitButtonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  captureButton: { position: 'absolute', bottom: 30, alignSelf: 'center', backgroundColor: '#fff', paddingVertical: 14, paddingHorizontal: 24, borderRadius: 30 },
  captureText: { fontWeight: '700', fontSize: 16 },
});
