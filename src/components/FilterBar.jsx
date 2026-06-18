import React from 'react';
import '../styles/FilterBar.css';

export default function FilterBar({
  filterJantina,
  setFilterJantina,
  filterMataPelajaran,
  setFilterMataPelajaran,
  searchNama,
  setSearchNama,
  mataPelajaranList,
  onResetFilters,
}) {
  return (
    <div className="filter-bar">
      <div className="filter-group search-group">
        <input
          type="text"
          placeholder="🔍 Cari nama guru..."
          value={searchNama}
          onChange={(e) => setSearchNama(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="filter-group">
        <select
          value={filterJantina}
          onChange={(e) => setFilterJantina(e.target.value)}
          className="filter-select"
        >
          <option value="">📌 Semua Jantina</option>
          <option value="Lelaki">👨 Lelaki</option>
          <option value="Perempuan">👩 Perempuan</option>
        </select>
      </div>

      <div className="filter-group">
        <select
          value={filterMataPelajaran}
          onChange={(e) => setFilterMataPelajaran(e.target.value)}
          className="filter-select"
        >
          <option value="">📚 Semua Mata Pelajaran</option>
          {mataPelajaranList.map((mataPelajaran) => (
            <option key={mataPelajaran} value={mataPelajaran}>
              {mataPelajaran}
            </option>
          ))}
        </select>
      </div>

      <button onClick={onResetFilters} className="reset-button">
        🔄 Reset Filter
      </button>
    </div>
  );
}