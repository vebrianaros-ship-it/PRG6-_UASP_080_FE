import axios from 'axios';

export const API_BASE_URL = 'http://10.1.15.171:8080';

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  timeout: 10000,
});

// ===================== DEPALACE =====================

// READ (all)
export const getAllDePalace = async () => {
  try {
    const response = await api.get('/people');
    return response.data; // { status, message, data }
  } catch (error) {
    console.error('API Error (getAllDePalace):', error.message);
    return { status: 500, message: 'Gagal mengambil data user', data: null };
  }
};

// READ (by id)
export const getDePalaceById = async (idUser) => {
  try {
    const response = await api.get(`/people/${idUser}`);
    return response.data;
  } catch (error) {
    console.error('API Error (getDePalaceById):', error.message);
    return { status: 500, message: 'Gagal mengambil detail user', data: null };
  }
};

// CREATE
export const createDePalace = async (
  namaUser,
  jenisUser,
  hubunganUser,
  photoUri,
) => {
  try {
    const formData = new FormData();

    formData.append('namaUser', namaUser);
    formData.append('jenisUser', jenisUser);
    formData.append('hubunganUser', hubunganUser);

    if (photoUri) {
      formData.append('fotoUser', {
        uri: Platform.OS === 'android'
          ? photoUri
          : photoUri.replace('file://', ''),
        name: `foto_${Date.now()}.jpg`,
        type: 'image/jpeg',
      });
    }

    console.log('Photo URI:', photoUri);

    const response = await api.post('/people', formData);

    return response.data;
  } catch (error) {
    console.log('Create Error:', error.response?.data || error.message);

    return (
      error.response?.data || {
        status: 500,
        message: 'Gagal menyimpan data',
        data: null,
      }
    );
  }
};

// UPDATE
export const updateDePalace = async (idUser, payload) => {
  try {
    const response = await api.put(`/people/${idUser}`, payload);
    return response.data;
  } catch (error) {
    console.error('API Error (updateDePalace):', error.message);
    return error.response?.data || { status: 500, message: 'Gagal mengupdate user', data: null };
  }
};

export const deleteuser = async (idUser) => {
  try {
    const response = await api.delete(`/people/${idUser}`);
    return response.data;
  } catch (error) {
    console.error('API Error (deleteuser):', error.message);
    return error.response?.data || { status: 500, message: 'Gagal menghapus user', data: null };
  }
};

// ===================== DEMOMENT =====================

// READ (all)
export const getAllDeMoment = async () => {
  try {
    const response = await api.get('/tracker');
    return response.data;
  } catch (error) {
    console.error('API Error (getAllDeMoment):', error.message);
    return { status: 500, message: 'Gagal mengambil data momen', data: null };
  }
};

// READ (by id)
export const getDeMomentById = async (idTrs) => {
  try {
    const response = await api.get(`/tracker/${idTrs}`);
    return response.data;
  } catch (error) {
    console.error('API Error (getDeMomentById):', error.message);
    return { status: 500, message: 'Gagal mengambil detail momen', data: null };
  }
};

// CREATE (multipart: idLokasi, namaFoto, foto)
// CREATE (multipart: idLokasi, namaFoto, foto)
export const createDeMoment = async (payload) => {
  try {
    const response = await api.post('/tracker', payload);
    return response.data;
  } catch (error) {
    console.error('API Error (createDeMoment):', error.message);
    return error.response?.data || { status: 500, message: 'Gagal menambahkan momen', data: null };
  }
};

// DELETE
export const deleteDeMoment = async (idTrs) => {
  try {
    const response = await api.delete(`/tracker/${idTrs}`);
    return response.data;
  } catch (error) {
    console.error('API Error (deleteDeMoment):', error.message);
    return error.response?.data || { status: 500, message: 'Gagal menghapus momen', data: null };
  }
};

export default api;
