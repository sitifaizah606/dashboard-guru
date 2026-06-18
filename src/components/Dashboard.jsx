import React, { useState, useEffect } from 'react';
import { guruService } from '../services/guruService';
import GuruTable from './GuruTable';
import FilterBar from './FilterBar';
import '../styles/Dashboard.css';

export default function Dashboard() {
  const [guru, setGuru] = useState([]);
  const [filteredGuru, setFilteredGuru] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterJantina, setFilterJantina] = useState('');
  const [filterMataPelajaran, setFilterMataPelajaran] = useState('');
  const [searchNama, setSearchNama] = useState('');
  const [mataPelajaranList, setMataPelajaranList] = useState([]);

  // Load semua guru pada mount
  useEffect(() => {
    loadGuru();
  }, []);

  // Load data guru
  const loadGuru = async () => {
    try {
      setLoading(true);
      const data = await guruService.getAllGuru();
      setGuru(data || []);
      setFilteredGuru(data || []);
      
      // Dapatkan senarai mata pelajaran
      const mataPelajaran = await guruService.getMataPelajaranList();
      setMataPelajaranList(mataPelajaran);
      
      setError(null);
    } catch (err) {
      setError('Gagal memuatkan data guru: ' + err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Apply filters
  useEffect(() => {
    let filtered = guru;

    // Filter by jantina
    if (filterJantina) {
      filtered = filtered.filter(g => g.jantina === filterJantina);
    }

    // Filter by mata pelajaran
    if (filterMataPelajaran) {
      filtered = filtered.filter(g => g.mata_pelajaran === filterMataPelajaran);
    }

    // Search by nama
    if (searchNama) {
      filtered = filtered.filter(g =>
        g.nama.toLowerCase().includes(searchNama.toLowerCase())
      );
    }

    setFilteredGuru(filtered);
  }, [filterJantina, filterMataPelajaran, searchNama, guru]);

  // Handle reset filters
  const handleResetFilters = () => {
    setFilterJantina('');
    setFilterMataPelajaran('');
    setSearchNama('');
  };

  // Statistics
  const stats = {
    total: guru.length,
    lelaki: guru.filter(g => g.jantina === 'Lelaki').length,
    perempuan: guru.filter(g => g.jantina === 'Perempuan').length,
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Sedang memuatkan data...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="header">
        <h1>📊 Dashboard Guru</h1>
        <p>Senarai {stats.total} Orang Guru</p>
      </header>

      {error && <div className="error-message">{error}</div>}

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card total">
          <h3>{stats.total}</h3>
          <p>Jumlah Guru</p>
        </div>
        <div className="stat-card lelaki">
          <h3>{stats.lelaki}</h3>
          <p>Guru Lelaki</p>
        </div>
        <div className="stat-card perempuan">
          <h3>{stats.perempuan}</h3>
          <p>Guru Perempuan</p>
        </div>
      </div>

      {/* Filter Bar */}
      <FilterBar
        filterJantina={filterJantina}
        setFilterJantina={setFilterJantina}
        filterMataPelajaran={filterMataPelajaran}
        setFilterMataPelajaran={setFilterMataPelajaran}
        searchNama={searchNama}
        setSearchNama={setSearchNama}
        mataPelajaranList={mataPelajaranList}
        onResetFilters={handleResetFilters}
      />

      {/* Results Info */}
      <div className="results-info">
        <p>Menunjukkan <strong>{filteredGuru.length}</strong> guru dari <strong>{guru.length}</strong></p>
      </div>

      {/* Guru Table */}
      <GuruTable guru={filteredGuru} />
    </div>
  );
}