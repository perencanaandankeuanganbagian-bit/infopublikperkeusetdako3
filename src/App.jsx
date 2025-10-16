import React, { useState } from "react";
import "./style.css";
import Home from "./pages/Home";
import Profil from "./pages/Profil";
import Informasi from "./pages/Informasi";
import Dokumen from "./pages/Dokumen";
import Keuangan from "./pages/Keuangan";
import Hubungi from "./pages/Hubungi";

export default function App() {
  const [active, setActive] = useState("home");

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">PK</div>
            <div>
              <h1 className="text-lg font-semibold">Publikasi Informasi Publik</h1>
              <p className="text-sm text-gray-500">Bagian Perencanaan & Keuangan — Sekretariat Daerah Kota Parepare</p>
            </div>
          </div>

          <nav className="flex items-center gap-3">
            <button onClick={() => setActive('home')} className={active==='home' ? 'px-3 py-2 bg-blue-600 text-white rounded' : 'px-3 py-2 text-gray-700 hover:bg-gray-100 rounded'}>Beranda</button>
            <button onClick={() => setActive('profil')} className={active==='profil' ? 'px-3 py-2 bg-blue-600 text-white rounded' : 'px-3 py-2 text-gray-700 hover:bg-gray-100 rounded'}>Profil</button>
            <button onClick={() => setActive('informasi')} className={active==='informasi' ? 'px-3 py-2 bg-blue-600 text-white rounded' : 'px-3 py-2 text-gray-700 hover:bg-gray-100 rounded'}>Informasi Publik</button>
            <button onClick={() => setActive('dokumen')} className={active==='dokumen' ? 'px-3 py-2 bg-blue-600 text-white rounded' : 'px-3 py-2 text-gray-700 hover:bg-gray-100 rounded'}>Dokumen</button>
            <button onClick={() => setActive('keuangan')} className={active==='keuangan' ? 'px-3 py-2 bg-blue-600 text-white rounded' : 'px-3 py-2 text-gray-700 hover:bg-gray-100 rounded'}>Keuangan</button>
            <button onClick={() => setActive('hubungi')} className={active==='hubungi' ? 'px-3 py-2 bg-blue-600 text-white rounded' : 'px-3 py-2 text-gray-700 hover:bg-gray-100 rounded'}>Hubungi</button>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {active === "home" && <Home />}
        {active === "profil" && <Profil />}
        {active === "informasi" && <Informasi />}
        {active === "dokumen" && <Dokumen />}
        {active === "keuangan" && <Keuangan />}
        {active === "hubungi" && <Hubungi />}
      </main>

      <footer className="bg-white border-t mt-8">
        <div className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between text-sm text-gray-600">
          <div>© {new Date().getFullYear()} Bagian Perencanaan & Keuangan — Kota Parepare</div>
          <div>Alamat kantor • Email: perencanaan@parepare.go.id</div>
        </div>
      </footer>
    </div>
  );
}