import { supabase } from '../config/supabase';

export const guruService = {
  // Ambil semua guru
  async getAllGuru() {
    try {
      const { data, error } = await supabase
        .from('guru')
        .select('*')
        .order('nama', { ascending: true });
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error mengambil data guru:', error);
      throw error;
    }
  },

  // Filter guru mengikut jantina
  async getGuruByJantina(jantina) {
    try {
      const { data, error } = await supabase
        .from('guru')
        .select('*')
        .eq('jantina', jantina)
        .order('nama', { ascending: true });
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error filter guru by jantina:', error);
      throw error;
    }
  },

  // Filter guru mengikut mata pelajaran
  async getGuruByMataPelajaran(mataPelajaran) {
    try {
      const { data, error } = await supabase
        .from('guru')
        .select('*')
        .eq('mata_pelajaran', mataPelajaran)
        .order('nama', { ascending: true });
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error filter guru by mata pelajaran:', error);
      throw error;
    }
  },

  // Cari guru mengikut nama
  async searchGuru(nama) {
    try {
      const { data, error } = await supabase
        .from('guru')
        .select('*')
        .ilike('nama', `%${nama}%`)
        .order('nama', { ascending: true });
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error search guru:', error);
      throw error;
    }
  },

  // Tambah guru baru
  async addGuru(guruData) {
    try {
      const { data, error } = await supabase
        .from('guru')
        .insert([guruData])
        .select();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error menambah guru:', error);
      throw error;
    }
  },

  // Update guru
  async updateGuru(id, guruData) {
    try {
      const { data, error } = await supabase
        .from('guru')
        .update(guruData)
        .eq('id', id)
        .select();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error update guru:', error);
      throw error;
    }
  },

  // Delete guru
  async deleteGuru(id) {
    try {
      const { error } = await supabase
        .from('guru')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
    } catch (error) {
      console.error('Error delete guru:', error);
      throw error;
    }
  },

  // Dapatkan senarai mata pelajaran unik
  async getMataPelajaranList() {
    try {
      const { data, error } = await supabase
        .from('guru')
        .select('mata_pelajaran');
      
      if (error) throw error;
      
      const uniqueMataPelajaran = [...new Set(data.map(g => g.mata_pelajaran))];
      return uniqueMataPelajaran.sort();
    } catch (error) {
      console.error('Error dapatkan senarai mata pelajaran:', error);
      throw error;
    }
  }
};