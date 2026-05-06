// ==================== DATA DEFAULT ====================
const defaultModuleContent = {
    kopText: `<h2>MODUL AJAR</h2>
<h1>PENDIDIKAN AGAMA ISLAM DAN BUDI PEKERTI</h1>
<p>SMP / MTs KELAS VII (FASE D) - SEMESTER 1</p>
<hr>
<h3>ASMAUL HUSNA: Al-Khāliq, Al-Bārī, Al-Muṣawwir</h3>`,
    
    infoTable: `<tr><td width="35%">Satuan Pendidikan</td><td>: SMP Negeri 1 Contoh</td></tr>
<tr><td>Kelas / Fase</td><td>: VII / D</td></tr>
<tr><td>Semester</td><td>: 1 (Ganjil)</td></tr>
<tr><td>Mata Pelajaran</td><td>: Pendidikan Agama Islam dan Budi Pekerti</td></tr>
<tr><td>Materi Pokok</td><td>: Asmaul Husna (Al-Khāliq, Al-Bārī, Al-Muṣawwir)</td></tr>
<tr><td>Alokasi Waktu</td><td>: 2 Pertemuan (4 JP x 40 menit)</td></tr>
<tr><td>Model Pembelajaran</td><td>: Problem Based Learning (PBL)</td></tr>
<tr><td>Profil Pelajar Pancasila</td><td>: Beriman, Bernalar Kritis, Kreatif</td></tr>
<tr><td>Tahun Penyusunan</td><td>: 2025</td></tr>`,
    
    kompetensiAwal: `<ul><li>Mampu membaca dan menulis lafaz Asmaul Husna meskipun belum lancar.</li><li>Memahami secara sederhana bahwa Allah Swt. memiliki nama-nama yang baik (Asmaul Husna).</li><li>Pernah mendengar istilah Al-Khāliq, Al-Bārī, Al-Muṣawwir.</li><li>Mampu membedakan antara ciptaan Allah dan buatan manusia.</li></ul>`,
    
    tujuanPembelajaran: `<table border="1" cellpadding="8" style="width:100%; border-collapse:collapse;">
<tr><th>Kode</th><th>Ranah</th><th>Tujuan Pembelajaran</th></tr>
<tr><td>C2</td><td>Memahami</td><td>Menjelaskan makna Al-Khāliq, Al-Bārī, Al-Muṣawwir dengan bahasa sendiri.</td></tr>
<tr><td>C4</td><td>Menganalisis</td><td>Menganalisis perbedaan dan keterkaitan ketiga Asmaul Husna.</td></tr>
<tr><td>P3</td><td>Praktik</td><td>Mempraktikkan pelafalan yang benar dari ketiga Asmaul Husna.</td></tr>
<tr><td>A5</td><td>Karakter</td><td>Menumbuhkan sikap kagum, bersyukur, dan kreatif.</td></tr>
</table>`,
    
    pemahamanBermakna: `<ul><li>Allah Swt. memiliki kekuatan mutlak sebagai pencipta (Al-Khāliq), pengatur (Al-Bārī), dan pemberi bentuk (Al-Muṣawwir).</li><li>Setiap makhluk adalah bukti keindahan tiga nama Allah tersebut.</li><li>Memahami Asmaul Husna memotivasi untuk berkarya kreatif dan menjaga alam.</li></ul>`,
    
    pertanyaanPemantik: `<ol><li>Siapa yang pernah melihat patung? Apakah patung bisa menciptakan kehidupan?</li><li>Mengapa wajah setiap manusia berbeda-beda?</li><li>Apa perbedaan "membuat" dan "menciptakan dari ketiadaan"?</li><li>Pernahkah membaca QS. Al-Hasyr ayat 24?</li></ol>`,
    
    kegiatanPembelajaran: `<h4>Pertemuan 1 (80 menit)</h4>
<p><strong>Pendahuluan:</strong> Salam, doa, apersepsi, tujuan pembelajaran.</p>
<p><strong>Kegiatan Inti:</strong> Orientasi masalah, diskusi kelompok, penyelidikan.</p>
<p><strong>Penutup:</strong> Refleksi, kesimpulan.</p>
<h4>Pertemuan 2 (80 menit)</h4>
<p><strong>Pendahuluan:</strong> Review materi.</p>
<p><strong>Kegiatan Inti:</strong> Presentasi kelompok, analisis, evaluasi.</p>
<p><strong>Penutup:</strong> Kesimpulan, doa.</p>`,
    
    asesmen: `<h4>Asesmen Diagnostik</h4>
<ul><li>Apa arti Asmaul Husna?</li><li>Sebutkan 3 contoh Asmaul Husna.</li></ul>
<h4>Asesmen Formatif</h4>
<p>Rubrik diskusi kelompok (partisipasi, pemahaman, kerjasama, komunikasi).</p>
<h4>Asesmen Sumatif</h4>
<ol><li>Jelaskan perbedaan Al-Khāliq, Al-Bārī, Al-Muṣawwir!</li>
<li>Sebutkan 3 contoh alam yang menunjukkan Al-Muṣawwir!</li>
<li>Tuliskan QS. Al-Hasyr ayat 24!</li></ol>`,
    
    diferensiasi: `<table border="1" cellpadding="6" style="width:100%">
<tr><th>Kategori</th><th>Strategi</th></tr>
<tr><td>Siswa kemampuan tinggi</td><td>Analisis sains, puisi, kaligrafi</td></tr>
<tr><td>Siswa kemampuan rendah</td><td>Gambar, video, scaffolding</td></tr>
<tr><td>Gaya belajar visual</td><td>Mind map, poster</td></tr>
<tr><td>Gaya belajar kinestetik</td><td>Membuat bentuk dari tanah liat</td></tr>
</table>`,
    
    mediaSumber: `<h4>Media:</h4>
<ul><li>PPT/Slide interaktif</li><li>Video keajaiban penciptaan</li><li>Kartu kasus</li><li>LKPD</li></ul>
<h4>Sumber Belajar:</h4>
<ul><li>Buku PAI Kelas VII Kemenag</li><li>QS. Al-Hasyr: 24</li><li>Tafsir Jalalain</li></ul>
<div style="background:#f5f0e0; padding:12px; text-align:center; margin-top:10px;">
<p style="font-size:1.2rem">هُوَ اللَّهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ</p>
<p>"Dialah Allah Yang Menciptakan, Yang Mengadakan, Yang Membentuk Rupa" (QS. Al-Hasyr: 24)</p>
</div>`,
    
    refleksi: `<h4>Refleksi Guru:</h4>
<ul><li>Apakah model PBL berhasil?</li><li>Apakah waktu sesuai?</li><li>Apakah semua siswa aktif?</li></ul>
<h4>Refleksi Siswa:</h4>
<p>Nama: _______________</p>
<p>Hal baru yang kudapat: _______________</p>
<p>Aku masih bingung tentang: _______________</p>`,
    
    lampiran: `<h4>Lampiran 1: LKPD</h4>
<p><strong>Nama Kelompok:</strong> _____________</p>
<ol><li>Bacalah QS. Al-Hasyr: 24!</li><li>Isilah tabel perbandingan Asmaul Husna!</li><li>Jawablah kasus Raka!</li></ol>
<h4>Lampiran 2: Kartu Kasus "Raka"</h4>
<div style="background:#eef4ea; padding:15px; border-left:8px solid #1a3c34;">
<p><strong>Raka:</strong> "Apa bedanya Al-Khāliq, Al-Bārī, Al-Muṣawwir? Apakah pelukis bisa disebut Al-Muṣawwir?"</p>
</div>
<h4>Lampiran 3: Glosarium</h4>
<table border="1" cellpadding="6" style="width:100%">
<tr><th>Istilah</th><th>Arti</th></tr>
<tr><td>Asmaul Husna</td><td>Nama-nama Allah yang baik</td></tr>
<tr><td>Al-Khāliq</td><td>Maha Pencipta</td></tr>
<tr><td>Al-Bārī</td><td>Maha Mengadakan</td></tr>
<tr><td>Al-Muṣawwir</td><td>Maha Membentuk Rupa</td></tr>
</table>`,
    
    ttdWord: `<div class="ttd-kiri">
<p>Mengetahui,</p>
<p>Kepala Sekolah</p>
<br><br><br>
<p>(_______________________)</p>
<p>NIP. __________________</p>
</div>
<div class="ttd-kanan">
<p>[Nama Kota], Januari 2025</p>
<p>Guru Mata Pelajaran</p>
<br><br><br>
<p>(_______________________)</p>
<p>NIP. __________________</p>
</div>`,
    
    logoBase64: '',
    logoDisplay: 'none'
};

// ==================== VARIABEL GLOBAL ====================
let modulList = [];
let currentModuleId = null;
const editors = {};
let renameModuleId = null;

// ==================== FUNGSI UTILITY ====================
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showStatus(message, color) {
    const statusEl = document.getElementById('saveStatus');
    if (statusEl) {
        statusEl.textContent = message;
        statusEl.style.background = color;
        setTimeout(() => {
            if (statusEl.textContent === message) {
                statusEl.textContent = '✅ Tersimpan';
                statusEl.style.background = '#1a1a2e';
            }
        }, 2000);
    }
}

// ==================== QUILL EDITOR ====================
function initQuillEditor(elementId, defaultContent) {
    const container = document.getElementById(elementId);
    if (!container) return null;
    
    const toolbarOptions = [
        [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
        [{ 'font': [] }],
        ['bold', 'italic', 'underline', 'strike'],
        [{ 'color': [] }, { 'background': [] }],
        [{ 'list': 'ordered'}, { 'list': 'bullet' }],
        [{ 'align': [] }],
        ['link', 'clean']
    ];
    
    const quill = new Quill(container, {
        theme: 'snow',
        modules: { toolbar: toolbarOptions },
        placeholder: 'Ketik atau tempel konten di sini...'
    });
    
    if (defaultContent) {
        quill.root.innerHTML = defaultContent;
    }
    
    return quill;
}

function initializeAllEditors() {
    editors.kompetensiAwal = initQuillEditor('kompetensiAwal', defaultModuleContent.kompetensiAwal);
    editors.tujuanPembelajaran = initQuillEditor('tujuanPembelajaran', defaultModuleContent.tujuanPembelajaran);
    editors.pemahamanBermakna = initQuillEditor('pemahamanBermakna', defaultModuleContent.pemahamanBermakna);
    editors.pertanyaanPemantik = initQuillEditor('pertanyaanPemantik', defaultModuleContent.pertanyaanPemantik);
    editors.kegiatanPembelajaran = initQuillEditor('kegiatanPembelajaran', defaultModuleContent.kegiatanPembelajaran);
    editors.asesmen = initQuillEditor('asesmen', defaultModuleContent.asesmen);
    editors.diferensiasi = initQuillEditor('diferensiasi', defaultModuleContent.diferensiasi);
    editors.mediaSumber = initQuillEditor('mediaSumber', defaultModuleContent.mediaSumber);
    editors.refleksi = initQuillEditor('refleksi', defaultModuleContent.refleksi);
    editors.lampiran = initQuillEditor('lampiran', defaultModuleContent.lampiran);
}

// ==================== CRUD MODUL ====================
function saveCurrentModule() {
    if (!currentModuleId) return;
    
    const currentModule = modulList.find(m => m.id === currentModuleId);
    if (!currentModule) return;
    
    const moduleData = currentModule.data;
    
    moduleData.kopText = document.getElementById('kopText').innerHTML;
    moduleData.infoTable = document.getElementById('infoTable').innerHTML;
    moduleData.ttdWord = document.getElementById('ttdWord').innerHTML;
    
    for (const [key, quill] of Object.entries(editors)) {
        if (quill) {
            moduleData[key] = quill.root.innerHTML;
        }
    }
    
    const logoImg = document.getElementById('schoolLogo');
    if (logoImg && logoImg.src && logoImg.style.display !== 'none' && logoImg.src !== '') {
        moduleData.logoBase64 = logoImg.src;
        moduleData.logoDisplay = logoImg.style.display;
    } else {
        moduleData.logoBase64 = '';
        moduleData.logoDisplay = 'none';
    }
}

function loadModuleToEditor() {
    if (!currentModuleId) return;
    
    const currentModule = modulList.find(m => m.id === currentModuleId);
    if (!currentModule) return;
    
    const data = currentModule.data;
    
    document.getElementById('kopText').innerHTML = data.kopText || defaultModuleContent.kopText;
    document.getElementById('infoTable').innerHTML = data.infoTable || defaultModuleContent.infoTable;
    document.getElementById('ttdWord').innerHTML = data.ttdWord || defaultModuleContent.ttdWord;
    
    const editorKeys = ['kompetensiAwal', 'tujuanPembelajaran', 'pemahamanBermakna', 'pertanyaanPemantik', 
                        'kegiatanPembelajaran', 'asesmen', 'diferensiasi', 'mediaSumber', 'refleksi', 'lampiran'];
    
    for (const key of editorKeys) {
        if (editors[key]) {
            const content = data[key];
            if (content && content !== '') {
                editors[key].root.innerHTML = content;
            } else {
                editors[key].root.innerHTML = defaultModuleContent[key];
            }
        }
    }
    
    const logoImg = document.getElementById('schoolLogo');
    if (data.logoBase64 && data.logoBase64 !== '') {
        logoImg.src = data.logoBase64;
        logoImg.style.display = data.logoDisplay || 'block';
    } else {
        logoImg.src = '';
        logoImg.style.display = 'none';
    }
}

function saveAllDataToStorage() {
    saveCurrentModule();
    const storageData = { modulList, currentModuleId };
    localStorage.setItem('modulAjarMultiSystem', JSON.stringify(storageData));
}

function saveAllData() {
    saveCurrentModule();
    saveAllDataToStorage();
    showStatus('✅ Tersimpan', '#2ecc71');
}

function renderModuleList() {
    const moduleListDiv = document.getElementById('moduleList');
    if (!moduleListDiv) return;
    
    moduleListDiv.innerHTML = '';
    modulList.forEach(modul => {
        const moduleItem = document.createElement('div');
        moduleItem.className = `module-item ${modul.id === currentModuleId ? 'active' : ''}`;
        moduleItem.innerHTML = `
            <div class="module-title" data-id="${modul.id}">${escapeHtml(modul.title)}</div>
            <div class="module-actions">
                <button class="btn-rename-module" data-id="${modul.id}" title="Edit Nama">✏️</button>
                <button class="btn-delete-module" data-id="${modul.id}" title="Hapus Modul">🗑️</button>
            </div>
        `;
        
        moduleItem.querySelector('.module-title').addEventListener('click', (e) => {
            e.stopPropagation();
            if (currentModuleId !== modul.id) {
                saveCurrentModule();
                currentModuleId = modul.id;
                loadModuleToEditor();
                renderModuleList();
                showStatus('📂 Berganti modul', '#3498db');
            }
        });
        
        moduleItem.querySelector('.btn-rename-module').addEventListener('click', (e) => {
            e.stopPropagation();
            renameModuleId = modul.id;
            document.getElementById('renameInput').value = modul.title;
            document.getElementById('renameModal').style.display = 'block';
        });
        
        moduleItem.querySelector('.btn-delete-module').addEventListener('click', (e) => {
            e.stopPropagation();
            if (modulList.length === 1) {
                alert('Minimal harus ada 1 modul!');
                return;
            }
            if (confirm(`Hapus modul "${modul.title}"?`)) {
                const index = modulList.findIndex(m => m.id === modul.id);
                if (index !== -1) {
                    modulList.splice(index, 1);
                    if (currentModuleId === modul.id) {
                        currentModuleId = modulList[0].id;
                    }
                    saveAllDataToStorage();
                    renderModuleList();
                    loadModuleToEditor();
                    showStatus('🗑️ Modul dihapus', '#e74c3c');
                }
            }
        });
        
        moduleListDiv.appendChild(moduleItem);
    });
}

function createNewModule(title) {
    const newId = Date.now().toString();
    const newModule = {
        id: newId,
        title: title,
        data: JSON.parse(JSON.stringify(defaultModuleContent))
    };
    modulList.push(newModule);
    currentModuleId = newId;
    saveAllDataToStorage();
    renderModuleList();
    loadModuleToEditor();
    showStatus('📄 Modul baru dibuat', '#8e44ad');
}

function resetToDefault() {
    if (confirm('Reset modul ini ke default?')) {
        const currentModule = modulList.find(m => m.id === currentModuleId);
        if (currentModule) {
            currentModule.data = JSON.parse(JSON.stringify(defaultModuleContent));
            loadModuleToEditor();
            saveAllDataToStorage();
            showStatus('🔄 Reset ke default', '#e67e22');
        }
    }
}

function duplicateModule() {
    if (!currentModuleId) return;
    
    const currentModule = modulList.find(m => m.id === currentModuleId);
    if (currentModule) {
        saveCurrentModule();
        const newId = Date.now().toString();
        const newModule = {
            id: newId,
            title: `${currentModule.title} (Copy)`,
            data: JSON.parse(JSON.stringify(currentModule.data))
        };
        modulList.push(newModule);
        currentModuleId = newId;
        saveAllDataToStorage();
        renderModuleList();
        loadModuleToEditor();
        showStatus('📋 Modul diduplikat', '#8e44ad');
    }
}

function loadDataFromStorage() {
    const saved = localStorage.getItem('modulAjarMultiSystem');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            modulList = data.modulList || [];
            currentModuleId = data.currentModuleId;
            
            if (modulList.length === 0) {
                createNewModule('Modul Ajar 1');
            }
        } catch(e) {
            console.error('Error loading:', e);
            createNewModule('Modul Ajar 1');
        }
    } else {
        createNewModule('Modul Ajar 1');
    }
    
    if (currentModuleId === null && modulList.length > 0) {
        currentModuleId = modulList[0].id;
    }
    
    renderModuleList();
    loadModuleToEditor();
}

// ==================== MODAL LOGO ====================
function setupLogoModal() {
    const modal = document.getElementById('logoModal');
    const uploadBtn = document.getElementById('uploadLogoBtn');
    const closeBtn = document.querySelector('.close-modal');
    const modalInput = document.getElementById('modalLogoInput');
    const confirmBtn = document.getElementById('confirmLogoBtn');
    const removeBtn = document.getElementById('removeLogoBtn');
    const preview = document.getElementById('logoPreview');
    let tempLogoUrl = '';
    
    if (!modal) return;
    
    if (uploadBtn) uploadBtn.onclick = () => modal.style.display = 'block';
    if (closeBtn) closeBtn.onclick = () => modal.style.display = 'none';
    window.onclick = (e) => { if (e.target === modal) modal.style.display = 'none'; };
    
    if (modalInput) {
        modalInput.onchange = (e) => {
            const file = e.target.files[0];
            if (file && (file.type === 'image/png' || file.type === 'image/jpeg' || file.type === 'image/jpg')) {
                const reader = new FileReader();
                reader.onload = (ev) => {
                    tempLogoUrl = ev.target.result;
                    if (preview) preview.innerHTML = `<img src="${tempLogoUrl}" style="max-width:150px;">`;
                };
                reader.readAsDataURL(file);
            } else {
                alert('Upload file PNG atau JPG');
            }
        };
    }
    
    if (confirmBtn) {
        confirmBtn.onclick = () => {
            if (tempLogoUrl) {
                const logoImg = document.getElementById('schoolLogo');
                if (logoImg) {
                    logoImg.src = tempLogoUrl;
                    logoImg.style.display = 'block';
                }
                modal.style.display = 'none';
                saveAllData();
                showStatus('🖼️ Logo tersimpan', '#27ae60');
            } else {
                alert('Pilih gambar terlebih dahulu');
            }
        };
    }
    
    if (removeBtn) {
        removeBtn.onclick = () => {
            const logoImg = document.getElementById('schoolLogo');
            if (logoImg) {
                logoImg.src = '';
                logoImg.style.display = 'none';
            }
            if (preview) preview.innerHTML = '';
            modal.style.display = 'none';
            saveAllData();
            showStatus('🗑️ Logo dihapus', '#e74c3c');
        };
    }
}

// ==================== MODAL RENAME ====================
function setupRenameModal() {
    const modal = document.getElementById('renameModal');
    const closeBtn = document.querySelector('.close-rename');
    const confirmBtn = document.getElementById('confirmRenameBtn');
    const cancelBtn = document.getElementById('cancelRenameBtn');
    
    if (!modal) return;
    
    if (closeBtn) closeBtn.onclick = () => modal.style.display = 'none';
    if (cancelBtn) cancelBtn.onclick = () => modal.style.display = 'none';
    window.onclick = (e) => { if (e.target === modal) modal.style.display = 'none'; };
    
    if (confirmBtn) {
        confirmBtn.onclick = () => {
            const newTitle = document.getElementById('renameInput').value.trim();
            if (newTitle && renameModuleId) {
                const modul = modulList.find(m => m.id === renameModuleId);
                if (modul) {
                    modul.title = newTitle;
                    saveAllDataToStorage();
                    renderModuleList();
                    showStatus('✏️ Nama modul diubah', '#2980b9');
                }
            }
            modal.style.display = 'none';
            renameModuleId = null;
        };
    }
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    initializeAllEditors();
    loadDataFromStorage();
    setupLogoModal();
    setupRenameModal();
    
    document.getElementById('saveBtn').addEventListener('click', saveAllData);
    document.getElementById('printBtn').addEventListener('click', () => window.print());
    document.getElementById('resetBtn').addEventListener('click', resetToDefault);
    document.getElementById('duplicateBtn').addEventListener('click', duplicateModule);
    document.getElementById('createModuleBtn').addEventListener('click', () => createNewModule(`Modul Ajar ${modulList.length + 1}`));
    
    setInterval(saveAllData, 15000);
});