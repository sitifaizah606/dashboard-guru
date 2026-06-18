import React from 'react';
import '../styles/GuruTable.css';

export default function GuruTable({ guru }) {
  if (guru.length === 0) {
    return (
      <div className="no-results">
        <p>❌ Tiada guru ditemui. Sila ubah filter anda.</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="guru-table">
        <thead>
          <tr>
            <th>No.</th>
            <th>Nama Guru</th>
            <th>Jantina</th>
            <th>Mata Pelajaran</th>
          </tr>
        </thead>
        <tbody>
          {guru.map((g, index) => (
            <tr key={g.id} className={index % 2 === 0 ? 'even' : 'odd'}>
              <td className="no-column">{index + 1}</td>
              <td className="nama-column">
                <span className="avatar">{g.nama.charAt(0)}</span>
                {g.nama}
              </td>
              <td className="jantina-column">
                <span className={`badge badge-${g.jantina.toLowerCase()}`}>
                  {g.jantina === 'Lelaki' ? '👨' : '👩'} {g.jantina}
                </span>
              </td>
              <td className="mata-pelajaran-column">
                <span className="subject-badge">{g.mata_pelajaran}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}