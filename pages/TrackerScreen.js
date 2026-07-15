import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  Alert,
  Image,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getAllDeMoment, deleteDeMoment, API_BASE_URL } from '../services/api';

export default function DeMomentScreen({ navigation }) {
  const [data, setData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  // Fungsi Read DeMoment [2,5 Point]
  const fetchData = async () => {
    const response = await getAllDeMoment();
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

  // Fungsi Delete DeMoment [2,5 Point]
  const handleDelete = (idTrs) => {
    Alert.alert('Hapus Data', 'Yakin hapus transaksi ini?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: async () => {
          const response = await deleteDeMoment(idTrs);
          if (response.status === 200) {
            fetchData();
          } else {
            Alert.alert('Error', response.message);
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('FormDeMoment')}>
        <Text style={styles.addButtonText}>+ Tambah Transaksi</Text>
      </TouchableOpacity>

      <FlatList
        data={data}
        keyExtractor={(item) => String(item.idTrs)}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('DeMomentDetail', { item })}>
            
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{item.namaUser}</Text>
              <Text style={styles.cardSub}>User: {item.idUser}</Text>
              <Text style={styles.cardSub}>
              Lat: {item.latLoc} | Lng: {item.longLoc}
            </Text>
            </View>
            <TouchableOpacity onPress={() => handleDelete(item.idTrs)} style={styles.deleteBtn}>
              <Text style={{ color: '#fff', fontWeight: '700' }}>Hapus</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Belum ada data transaksi.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  addButton: { backgroundColor: '#16a34a', padding: 14, borderRadius: 10, alignItems: 'center', marginBottom: 12 },
  addButtonText: { color: '#fff', fontWeight: '600' },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 10, borderRadius: 10, marginBottom: 10, gap: 10, elevation: 2 },
  thumb: { width: 56, height: 56, borderRadius: 8, backgroundColor: '#ddd' },
  noImage: { justifyContent: 'center', alignItems: 'center' },
  cardTitle: { fontSize: 15, fontWeight: 'bold', color: '#2c3e50' },
  cardSub: { fontSize: 12, color: '#555' },
  deleteBtn: { backgroundColor: '#dc2626', paddingVertical: 8, paddingHorizontal: 10, borderRadius: 8 },
  empty: { textAlign: 'center', marginTop: 40, color: '#888' },
});
