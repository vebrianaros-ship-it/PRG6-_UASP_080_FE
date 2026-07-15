import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getAllDePalace, deleteuser } from '../services/api';

export default function DePalaceScreen({ navigation }) {
  const [data, setData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

const handleDelete = (idUser) => {
      Alert.alert('Hapus Data', 'Yakin hapus user ini?', [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            const response = await deleteuser(idUser);
            if (response.status === 200) {
              fetchData();
            } else {
              Alert.alert('Error', response.message);
            }
          },
        },
      ]);
    };

  // Fungsi Read DePalace [5 Point]
  const fetchData = async () => {
    const response = await getAllDePalace();
    if (response.status === 200) {
      setData(response.data || []);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [])
  );

   

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('FormDePalace', { mode: 'create' })}
      >
        <Text style={styles.addButtonText}>+ Tambah user</Text>
      </TouchableOpacity>

      <FlatList
        data={data}
        keyExtractor={(item) => item.idUser}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('FormDePalace', { mode: 'update', item })}
          >
            <Text style={styles.cardTitle}>{item.namaUser}</Text>
            <Text style={styles.cardSub}>ID: {item.idUser}</Text>
            <Text style={styles.cardSub}>Jenis: {item.jenisUser} | Hubungan: {item.jenisUser}</Text>
            {item.fotoImage ? (
              <Image source={{ uri: `${API_BASE_URL}${item.fotoUser}` }} style={styles.thumb} />
            ) : (
              <View style={[styles.thumb, styles.noImage]}>
                <Text style={{ fontSize: 10, color: '#888' }}>No Photo</Text>
              </View>
            )}
            <TouchableOpacity onPress={() => handleDelete(item.idUser)} style={styles.deleteBtn}>
                          <Text style={{ color: '#fff', fontWeight: '700' }}>Hapus</Text>
                        </TouchableOpacity>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Belum ada data user.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  addButton: { backgroundColor: '#16a34a', padding: 14, borderRadius: 10, alignItems: 'center', marginBottom: 12 },
  addButtonText: { color: '#fff', fontWeight: '600' },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 10, marginBottom: 10, elevation: 2 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#2c3e50' },
  thumb: { width: 56, height: 56, borderRadius: 8, backgroundColor: '#ddd' },
  noImage: { justifyContent: 'center', alignItems: 'center' },
  cardSub: { fontSize: 13, color: '#555' },
  cardDesc: { fontSize: 13, marginTop: 4, color: '#333' },
  empty: { textAlign: 'center', marginTop: 40, color: '#888' },
  deleteBtn: { backgroundColor: '#dc2626', paddingVertical: 8, paddingHorizontal: 10, borderRadius: 8 },
});
