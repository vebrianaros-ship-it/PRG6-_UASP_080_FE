import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  Image,
} from 'react-native';
import { Dropdown } from '@carlos3g/element-dropdown';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { createDePalace, updateDePalace } from '../services/api';

// Data untuk dropdown
const Jenis_OPTIONS = [
  { label: 'Laki Laki', value: 'Laki Laki' },
  { label: 'Perempuan', value: 'Perempuan' },
];

export default function FormPeopleScreen({ navigation, route }) {
  const existing = route.params?.item || null;
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef(null);

  const [showCamera, setShowCamera] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [idUser, setidUser] = useState(existing?.idUser || '');
  const [namaUser, setnamaUser] = useState(existing?.namaUser || '');
  const [jenisUser, setjenisUser] = useState(existing?.jenisUser || '');
  const [hubunganUser, sethubunganUser] = useState(existing?.hubunganUser || '');
  const [saving, setSaving] = useState(false);

  const openCamera = async () => {
    if (!permission?.granted) {
      const res = await requestPermission();
      if (!res.granted) {
        Alert.alert('Izin ditolak', 'Aplikasi butuh izin kamera untuk fitur ini.');
        return;
      }
    }
    setShowCamera(true);
  };

  const takePicture = async () => {
    if (cameraRef.current) {
      const result = await cameraRef.current.takePictureAsync({ quality: 0.6 });
      setPhoto(result);
      setShowCamera(false);
    }
  };
  
  const handleSubmit = async () => {
    if (!idUser || !namaUser || !jenisUser || !hubunganUser){
      Alert.alert('Validasi', 'Semua field wajib diisi.');
      return;
    }

    setSaving(true);
    const response = await createDePalace(namaUser, jenisUser, hubunganUser, photo?.uri);
    setSaving(false);

    if (response.status === 201) {
      Alert.alert('Sukses', response.message);
      navigation.goBack();
    } else {
      Alert.alert('Error', response.message || 'Terjadi kesalahan');
    }
  };

  if (showCamera) {
    return (
      <View style={{ flex: 1 }}>
        <CameraView ref={cameraRef} style={{ flex: 1 }} facing="back" />
        <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
          <Text style={styles.captureText}>📸 Ambil Foto</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>ID User</Text>
      <TextInput 
        style={styles.input} 
        value={idUser} 
        onChangeText={setidUser}
        editable={!existing}
      />

      <Text style={styles.label}>Nama User</Text>
      <TextInput 
        style={styles.input} 
        value={namaUser} 
        onChangeText={setnamaUser}
        placeholder="cth: John Doe"
      />

      <Text style={styles.label}>Jenis User</Text>
      <Dropdown
        style={styles.dropdown}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        data={Jenis_OPTIONS}
        search={false}
        maxHeight={200}
        labelField="label"
        valueField="value"
        placeholder="Pilih Jenis User..."
        value={jenisUser}
        onChange={item => setjenisUser(item.value)}
      />

      <Text style={styles.label}>Hubungan User</Text>
      <TextInput 
        style={styles.input} 
        value={hubunganUser} 
        onChangeText={sethubunganUser}
        placeholder="cth: Ayah"
      />

      <Text style={{ marginTop: 20, fontWeight: '600', color: '#2c3e50' }}>Ambil foto untuk bukti transaksi</Text>

      <View style={{ height: 10 }} />

      <TouchableOpacity style={styles.cameraButton} onPress={openCamera}>
        <Text style={styles.cameraButtonText}>📷 Buka Kamera</Text>
      </TouchableOpacity>

      {photo && <Image source={{ uri: photo.uri }} style={styles.preview} />}

      <TouchableOpacity 
        style={styles.submitButton} 
        onPress={handleSubmit} 
        disabled={saving}
      >
        <Text style={styles.submitButtonText}>
          {saving ? 'Menyimpan...' : existing ? 'Update' : 'Simpan'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 16, 
    backgroundColor: '#f5f5f5' 
  },
  cameraButton: { backgroundColor: '#0ea5e9', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 20 },
  cameraButtonText: { color: '#fff', fontWeight: '600' },
  captureButton: { position: 'absolute', bottom: 30, alignSelf: 'center', backgroundColor: '#fff', paddingVertical: 14, paddingHorizontal: 24, borderRadius: 30 },
  captureText: { fontWeight: '700', fontSize: 16 },
  label: { 
    fontWeight: '600', 
    marginTop: 12, 
    marginBottom: 4, 
    color: '#2c3e50' 
  },
  input: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    borderRadius: 8, 
    padding: 10, 
    backgroundColor: '#fff',
    marginBottom: 4,
  },
  dropdown: {
    height: 46,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#fff',
    paddingHorizontal: 12,
  },
  placeholderStyle: {
    fontSize: 14,
    color: '#999',
  },
  selectedTextStyle: {
    fontSize: 14,
    color: '#2c3e50',
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 14,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  submitButton: { 
    backgroundColor: '#2563eb', 
    padding: 14, 
    borderRadius: 8, 
    alignItems: 'center', 
    marginTop: 24,
    marginBottom: 30,
  },
  submitButtonText: { 
    color: '#fff', 
    fontWeight: '700', 
    fontSize: 16 
  },
});