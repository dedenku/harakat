// ==========================================
// DATASET KARAKTER UNICODE
// ==========================================

// Daftar Harakat Dasar
const harakatData = [
    { id: 'h_fathah', char: '\u064E', name: 'Fathah', defaultSelected: true },
    { id: 'h_dammah', char: '\u064F', name: 'Dammah', defaultSelected: true },
    { id: 'h_kasrah', char: '\u0650', name: 'Kasrah', defaultSelected: true },
    { id: 'h_fathatain', char: '\u064B', name: 'Fathatain', defaultSelected: true },
    { id: 'h_dammatain', char: '\u064C', name: 'Dammatain', defaultSelected: true },
    { id: 'h_kasratain', char: '\u064D', name: 'Kasratain', defaultSelected: true },
    { id: 'h_shaddah', char: '\u0651', name: 'Shaddah', defaultSelected: true },
    { id: 'h_sukun', char: '\u0652', name: 'Sukun', defaultSelected: true }
];

// Daftar Harakat Panjang & Tajwid
const longHarakatData = [
    { id: 'h_fathah_berdiri', char: '\u0670', name: 'Fathah Berdiri', defaultSelected: true },
    { id: 'h_kasrah_berdiri', char: '\u0656', name: 'Kasrah Berdiri', defaultSelected: true },
    { id: 'h_dammah_terbalik', char: '\u0657', name: 'Dammah Terbalik', defaultSelected: true },
    { id: 'h_maddah', char: '\u0653', name: 'Maddah', defaultSelected: true },
    { id: 'h_sukun_bulat', char: '\u06DF', name: 'Sukun Bulat', defaultSelected: true },
    { id: 'h_sukun_kotak', char: '\u06E0', name: 'Sukun Kotak', defaultSelected: true },
    { id: 'h_maddah_kecil', char: '\u06E4', name: 'Maddah Kecil', defaultSelected: true },
    { id: 'h_waw_kecil', char: '\u06E5', name: 'Waw Kecil', defaultSelected: true }
];

// Harakat Pegon
const pegonHarakatData = [
    { id: 'h_pepet', char: '\u08E4', name: 'Pepet (e)', defaultSelected: true },
    { id: 'h_eu', char: '\u065B', name: 'Eu (Sunda)', defaultSelected: true }
];

// Huruf Pegon (Hanya di keyboard copier)
const pegonData = [
    { char: '\u08B4', name: 'Ga (Kaf t-3 bawah)' },
    { char: '\u06A0', name: 'Nga (Ain t-3)' },
    { char: '\u06A4', name: 'Pa (Fa t-3)' },
    { char: '\u06D1', name: 'Nya (Ya t-3)' },
    { char: '\u0686', name: 'Ca (Jim t-3)' },
    { char: '\u06BC', name: 'Ga (Jim t-3 / ؼ)' },
    { char: '\u06AC', name: 'Ga (Kaf t-1 atas)' },
    { char: '\u06AD', name: 'Ga (Kaf t-3 atas)' },
    { char: '\u06AF', name: 'Ga (Gaf)' },
    { char: '\u06A1', name: 'Ghayn t-3' }
];

// Simbol dan Hamzah
const extraData = [
    { id: 'h_hamzah_atas', char: '\u0654', name: 'Hamzah Atas', defaultSelected: false },
    { id: 'h_hamzah_bawah', char: '\u0655', name: 'Hamzah Bawah', defaultSelected: false },
    { id: 'h_koma_arab', char: '\u060C', name: 'Koma Arab', defaultSelected: false },
    { id: 'h_titik_koma_arab', char: '\u061B', name: 'Titik Koma Arab', defaultSelected: false },
    { id: 'h_tanya_arab', char: '\u061F', name: 'Tanya Arab', defaultSelected: false },
    { id: 'h_titik_arab', char: '\u06D4', name: 'Titik Arab', defaultSelected: false },
    { id: 'h_alif_maddah', char: '\u0622', name: 'Alif Maddah', defaultSelected: false },
    { id: 'h_alif_wasl', char: '\u0671', name: 'Alif Wasl', defaultSelected: false }
];

// Teks contoh untuk demonstrasi
const SAMPLE_TEXT = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۞ كَارَانْڠَانْ ڤَيڠُوْن سُوندَا ۞ اَلْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ';

const STORAGE_TAB_KEY = 'harakat_active_tab';

function switchTab(tabName, save = true) {
    const tabRemoverBtn = document.getElementById('tab-remover-btn');
    const tabCopierBtn = document.getElementById('tab-copier-btn');
    const paneRemover = document.getElementById('tab-pane-remover');
    const paneCopier = document.getElementById('tab-pane-copier');

    if (tabName === 'remover') {
        tabRemoverBtn.classList.add('active');
        tabCopierBtn.classList.remove('active');
        tabRemoverBtn.querySelector('svg')?.classList.add('text-blue-600');
        tabRemoverBtn.querySelector('svg')?.classList.remove('text-slate-500');
        tabCopierBtn.querySelector('svg')?.classList.remove('text-blue-600');
        tabCopierBtn.querySelector('svg')?.classList.add('text-slate-500');

        paneRemover.classList.remove('hidden');
        paneCopier.classList.add('hidden');
    } else if (tabName === 'copier') {
        tabCopierBtn.classList.add('active');
        tabRemoverBtn.classList.remove('active');
        tabCopierBtn.querySelector('svg')?.classList.add('text-blue-600');
        tabCopierBtn.querySelector('svg')?.classList.remove('text-slate-500');
        tabRemoverBtn.querySelector('svg')?.classList.remove('text-blue-600');
        tabRemoverBtn.querySelector('svg')?.classList.add('text-slate-500');

        paneCopier.classList.remove('hidden');
        paneRemover.classList.add('hidden');
    }

    if (save) {
        try {
            localStorage.setItem(STORAGE_TAB_KEY, tabName);
        } catch (e) {
            console.error('Gagal menyimpan tab ke localStorage:', e);
        }
    }
}

// ==========================================
// RENDER PAPAN KARAKTER (KEYBOARD COPIER)
// ==========================================

function createButtons(data, containerId, isHarakat = false) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';
    data.forEach(item => {
        const button = document.createElement('div');
        button.className = 'char-card bg-white border border-slate-200 rounded-xl p-3 md:p-4 flex flex-col items-center justify-center text-center space-y-2 shadow-xs';
        
        const displayChar = isHarakat ? '\u25CC' + item.char : item.char;
        
        button.innerHTML = `
            <span class="arabic-font leading-none text-slate-800">${displayChar}</span>
            <span class="text-[10px] font-semibold text-slate-500 uppercase tracking-tight leading-tight">${item.name}</span>
        `;
        
        button.onclick = () => {
            copyTextToClipboard(item.char);
            showNotification(`Tersalin: ${item.char} (${item.name})`);
        };
        container.appendChild(button);
    });
}

// ==========================================
// RENDER FILTER CHIPS (TANPA CHECKBOX KOTAK)
// ==========================================

const STORAGE_SELECTED_CHARS_KEY = 'harakat_selected_chars';

function getSavedSelectedChars() {
    try {
        const data = localStorage.getItem(STORAGE_SELECTED_CHARS_KEY);
        return data ? JSON.parse(data) : null;
    } catch (e) {
        console.error('Gagal membaca pilihan harakat dari localStorage:', e);
        return null;
    }
}

function saveSelectedCharsToStorage() {
    try {
        const selectedChars = getSelectedRemovalChars();
        localStorage.setItem(STORAGE_SELECTED_CHARS_KEY, JSON.stringify(selectedChars));
    } catch (e) {
        console.error('Gagal menyimpan pilihan harakat ke localStorage:', e);
    }
}

function createFilterChips(data, containerId, isHarakat = false, groupClass = 'filter-checkbox') {
    const container = document.getElementById(containerId);
    if (!container) return;

    const savedChars = getSavedSelectedChars();

    container.innerHTML = '';
    data.forEach(item => {
        const label = document.createElement('label');
        label.className = 'filter-chip inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs transition-all';
        
        const displayChar = isHarakat ? '\u25CC' + item.char : item.char;
        const isChecked = savedChars !== null ? savedChars.includes(item.char) : item.defaultSelected;
        const checkedAttr = isChecked ? 'checked' : '';

        label.innerHTML = `
            <input type="checkbox" data-char="${escapeUnicode(item.char)}" class="${groupClass}" ${checkedAttr}>
            <span class="chip-char font-serif text-sm leading-none">${displayChar}</span>
            <span class="font-medium">${item.name}</span>
        `;

        label.querySelector('input').addEventListener('change', () => {
            updateBadgeCount();
            saveSelectedCharsToStorage();
            processHarakatRemoval();
        });

        container.appendChild(label);
    });
}

function escapeUnicode(str) {
    return encodeURIComponent(str);
}

function unescapeUnicode(str) {
    return decodeURIComponent(str);
}

// ==========================================
// LOGIKA PENGHAPUS HARAKAT (TEXT PROCESSING)
// ==========================================

function getSelectedRemovalChars() {
    const checkboxes = document.querySelectorAll('.filter-checkbox:checked');
    const chars = [];
    checkboxes.forEach(cb => {
        const encodedChar = cb.getAttribute('data-char');
        if (encodedChar) {
            chars.push(unescapeUnicode(encodedChar));
        }
    });
    return chars;
}

function processHarakatRemoval() {
    const inputArea = document.getElementById('input-text');
    const outputArea = document.getElementById('output-text');
    const inputCharCount = document.getElementById('input-char-count');
    const outputCharCount = document.getElementById('output-char-count');
    const removedStats = document.getElementById('removed-stats');

    if (!inputArea || !outputArea) return;

    const originalText = inputArea.value;
    const selectedChars = getSelectedRemovalChars();

    inputCharCount.innerText = originalText.length.toLocaleString('id-ID');

    if (!originalText || selectedChars.length === 0) {
        outputArea.value = originalText;
        outputCharCount.innerText = originalText.length.toLocaleString('id-ID');
        removedStats.innerText = '0 harakat dihapus';
        return;
    }

    // Escape karakter spesial regex
    const escapedChars = selectedChars.map(c => {
        return '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0');
    }).join('');

    const regex = new RegExp(`[${escapedChars}]`, 'g');
    const matches = originalText.match(regex);
    const countRemoved = matches ? matches.length : 0;
    const cleanedText = originalText.replace(regex, '');

    outputArea.value = cleanedText;
    outputCharCount.innerText = cleanedText.length.toLocaleString('id-ID');
    removedStats.innerText = `${countRemoved.toLocaleString('id-ID')} harakat dihapus`;
}

function updateBadgeCount() {
    const allChecked = document.querySelectorAll('.filter-checkbox:checked').length;
    const badge = document.getElementById('selected-count-badge');
    if (badge) {
        badge.innerText = `${allChecked} dipilih`;
    }
}

// ==========================================
// PRESET CHECKLIST
// ==========================================

function setCheckboxesState(selector, checked) {
    document.querySelectorAll(selector).forEach(cb => {
        cb.checked = checked;
    });
    updateBadgeCount();
    saveSelectedCharsToStorage();
    processHarakatRemoval();
}

function applyPresetAllHarakat() {
    document.querySelectorAll('#filter-basic-container .filter-checkbox, #filter-long-container .filter-checkbox, #filter-pegon-container .filter-checkbox').forEach(cb => {
        cb.checked = true;
    });
    document.querySelectorAll('#filter-extra-container .filter-checkbox').forEach(cb => {
        cb.checked = false;
    });
    updateBadgeCount();
    saveSelectedCharsToStorage();
    processHarakatRemoval();
    showNotification('Preset diterapkan: Semua Harakat');
}

function applyPresetBasicOnly() {
    document.querySelectorAll('#filter-basic-container .filter-checkbox').forEach(cb => {
        cb.checked = true;
    });
    document.querySelectorAll('#filter-long-container .filter-checkbox, #filter-pegon-container .filter-checkbox, #filter-extra-container .filter-checkbox').forEach(cb => {
        cb.checked = false;
    });
    updateBadgeCount();
    saveSelectedCharsToStorage();
    processHarakatRemoval();
    showNotification('Preset diterapkan: Hanya Dasar');
}

// ==========================================
// CLIPBOARD & NOTIFIKASI
// ==========================================

function copyTextToClipboard(text) {
    if (!text) return;

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).catch(() => {
            fallbackCopy(text);
        });
    } else {
        fallbackCopy(text);
    }
}

function fallbackCopy(text) {
    const copyArea = document.getElementById('copy-area');
    if (!copyArea) return;

    copyArea.value = text;
    copyArea.select();
    copyArea.setSelectionRange(0, 99999);

    try {
        document.execCommand('copy');
    } catch (err) {
        console.error('Gagal menyalin clipboard:', err);
    }
}

let notificationTimeout;
function showNotification(message) {
    const notification = document.getElementById('notification');
    const messageDisplay = document.getElementById('notification-message');
    
    if (!notification || !messageDisplay) return;

    messageDisplay.innerText = message;
    notification.style.display = 'flex';
    
    clearTimeout(notificationTimeout);
    notificationTimeout = setTimeout(() => {
        notification.style.display = 'none';
    }, 2200);
}

// ==========================================
// EVENT LISTENERS & INISIALISASI
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Tab Navigation Listeners & Restore Tab Terakhir
    document.getElementById('tab-remover-btn')?.addEventListener('click', () => switchTab('remover'));
    document.getElementById('tab-copier-btn')?.addEventListener('click', () => switchTab('copier'));

    try {
        const savedTab = localStorage.getItem(STORAGE_TAB_KEY);
        if (savedTab === 'copier' || savedTab === 'remover') {
            switchTab(savedTab, false);
        }
    } catch (e) {
        console.error('Gagal membaca tab dari localStorage:', e);
    }

    // 2. Inisialisasi Filter Chips Penghapus Harakat
    createFilterChips(harakatData, 'filter-basic-container', true);
    createFilterChips(longHarakatData, 'filter-long-container', true);
    createFilterChips(pegonHarakatData, 'filter-pegon-container', true);
    createFilterChips(extraData, 'filter-extra-container', false);
    updateBadgeCount();

    // 3. Inisialisasi Papan Karakter (Keyboard)
    createButtons(harakatData, 'harakat-grid', true);
    createButtons(longHarakatData, 'long-harakat-grid', true);
    createButtons(pegonHarakatData, 'pegon-harakat-grid', true);
    createButtons(pegonData, 'pegon-grid', false);
    createButtons(extraData, 'extra-grid', false);

    // 4. Listener Input Teks (Realtime Processing)
    const inputArea = document.getElementById('input-text');
    if (inputArea) {
        inputArea.addEventListener('input', processHarakatRemoval);
    }

    // 5. Tombol-tombol Preset
    document.getElementById('btn-preset-all-harakat')?.addEventListener('click', applyPresetAllHarakat);
    document.getElementById('btn-preset-basic-harakat')?.addEventListener('click', applyPresetBasicOnly);
    document.getElementById('btn-select-all')?.addEventListener('click', () => {
        setCheckboxesState('.filter-checkbox', true);
        showNotification('Semua opsi harakat & simbol dipilih');
    });
    document.getElementById('btn-deselect-all')?.addEventListener('click', () => {
        setCheckboxesState('.filter-checkbox', false);
        showNotification('Semua pilihan dibatalkan');
    });

    // 6. Tombol Salin Output
    document.getElementById('btn-copy-output')?.addEventListener('click', () => {
        const outputArea = document.getElementById('output-text');
        if (outputArea && outputArea.value.trim() !== '') {
            copyTextToClipboard(outputArea.value);
            showNotification('Hasil teks berhasil disalin ke clipboard!');
        } else {
            showNotification('Tidak ada teks untuk disalin.');
        }
    });

    // 7. Tombol Aksi Input (Tempel, Contoh, Bersihkan)
    document.getElementById('btn-paste-input')?.addEventListener('click', async () => {
        try {
            if (navigator.clipboard && navigator.clipboard.readText) {
                const text = await navigator.clipboard.readText();
                if (text) {
                    inputArea.value = text;
                    processHarakatRemoval();
                    showNotification('Teks berhasil ditempel dari clipboard!');
                }
            } else {
                showNotification('Fitur tempel otomatis memerlukan izin clipboard peramban.');
            }
        } catch (err) {
            showNotification('Silakan tempel manual dengan Ctrl+V.');
        }
    });

    document.getElementById('btn-sample-input')?.addEventListener('click', () => {
        inputArea.value = SAMPLE_TEXT;
        processHarakatRemoval();
        showNotification('Contoh teks berhasil dimuat');
    });

    document.getElementById('btn-clear-input')?.addEventListener('click', () => {
        inputArea.value = '';
        processHarakatRemoval();
        showNotification('Teks input dikosongkan');
    });
});
