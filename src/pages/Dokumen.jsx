export default function Dokumen() {
  return (
    <div className="p-6 bg-white rounded shadow overflow-x-auto">
      <h2 className="text-xl font-semibold mb-2">Daftar Dokumen</h2>
      <table className="min-w-full text-left border">
        <thead>
          <tr className="bg-gray-100 border-b">
            <th className="p-3">Nama Dokumen</th>
            <th className="p-3">Tahun</th>
            <th className="p-3">Unduh</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b">
            <td className="p-3">Rencana Kerja</td>
            <td className="p-3">2025</td>
            <td className="p-3"><a href="#" className="text-blue-600 underline">Unduh</a></td>
          </tr>
          <tr>
            <td className="p-3">Laporan Kinerja</td>
            <td className="p-3">2024</td>
            <td className="p-3"><a href="#" className="text-blue-600 underline">Unduh</a></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}