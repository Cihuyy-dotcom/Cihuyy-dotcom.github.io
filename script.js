// DATA STRUKTUR MEDIS SEBAGAI AKSES UTAMA POPUP TEMA KESEHATAN
let selectedDoctorContext = {
    name: "dr. Alessya Camella, Sp.M",
    spec: "Eye Specialist",
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=150&q=80"
};

const modal = document.getElementById('infoModal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalRec = document.getElementById('modalRec');

// FUNGSI NAVIGASI HALAMAN (SINGLE PAGE APPLICATION)
function navigateToScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// MENAMPILKAN DETAIL JIKA TOMBOL KATEGORI DIKLIK
function showCategoryDetail(categoryTitle, comprehensiveDescription, specialistRecommendation) {
    modalTitle.innerText = categoryTitle;
    modalDesc.innerText = comprehensiveDescription;
    modalRec.innerText = specialistRecommendation;
    
    // Tentukan konteks dokter default berdasarkan kategori pilihan untuk simulasi video call
    if(categoryTitle.includes('Mata') || categoryTitle.includes('Oftalmologi')) {
        selectedDoctorContext = {
            name: "dr. Alessya Camella, Sp.M",
            spec: "Eye Specialist",
            avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=150&q=80"
        };
    } else if(categoryTitle.includes('Medicine') || categoryTitle.includes('Umum')) {
        selectedDoctorContext = {
            name: "dr. Yusuf Darmawanti, Sp.PD",
            spec: "Internal Medicine Specialist",
            avatar: "https://ui-avatars.com/api/?name=Yusuf+D&background=0d6efd&color=fff"
        };
    } else if(categoryTitle.includes('Geriatri')) {
        selectedDoctorContext = {
            name: "dr. Hendra Wijaya, Sp.PD-KGER",
            spec: "Geriatric Medicine Consultant",
            avatar: "https://ui-avatars.com/api/?name=Hendra+W&background=16a34a&color=fff"
        };
    } else if(categoryTitle.includes('Nutrisi')) {
        selectedDoctorContext = {
            name: "dr. Sarah Angelina, Sp.GK",
            spec: "Clinical Nutritionist Specialist",
            avatar: "https://ui-avatars.com/api/?name=Sarah+A&background=db2777&color=fff"
        };
    } else if(categoryTitle.includes('Kardiologi') || categoryTitle.includes('Hati')) {
        selectedDoctorContext = {
            name: "dr. Budi Santoso, Sp.JP(K)",
            spec: "Cardiovascular Specialist",
            avatar: "https://ui-avatars.com/api/?name=Budi+S&background=ea580c&color=fff"
        };
    } else {
        selectedDoctorContext = {
            name: "dr. Ahmad Bima, Sp.KO",
            spec: "Sports Medicine Specialist",
            avatar: "https://ui-avatars.com/api/?name=Ahmad+B&background=7c3aed&color=fff"
        };
    }
    
    modal.style.display = 'flex';
}

// MENAMPILKAN DETAIL PROFIL DOKTER UTAMA JIKA ITEM DOKTER DIKLIK
function showDoctorProfile(doctorName, detailedBio, specialty, avatarUrl) {
    modalTitle.innerText = doctorName;
    modalDesc.innerText = detailedBio;
    modalRec.innerText = "Jadwal Aktif Konsultasi: Senin - Jumat (Sesi Telemedika Interaktif Tersedia). Klik tombol di bawah untuk langsung terhubung.";
    
    selectedDoctorContext = {
        name: doctorName,
        spec: specialty,
        avatar: avatarUrl
    };
    
    modal.style.display = 'flex';
}

// EVENT LISTENER UNTUK TOMBOL UTAMA START VIDEO CALL DI DALAM MODAL
document.getElementById('modalCallActionBtn').addEventListener('click', function() {
    closeModal();
    
    // Set parameter visual layar video call sesuai konteks dokter yang dipilih
    document.getElementById('video-active-name').innerText = selectedDoctorContext.name;
    document.getElementById('video-active-spec').innerText = selectedDoctorContext.spec;
    document.getElementById('video-active-avatar').style.backgroundImage = `url('${selectedDoctorContext.avatar}')`;
    
    // Alihkan tampilan ke Halaman Video Call secara penuh
    navigateToScreen('screen-video');
});

function closeModal() {
    modal.style.display = 'none';
}

// LOGIKA PEMUTUSAN HUBUNGAN KONSULTASI VIDEO CALL DAN DIALIKKAN KE RATING
function endVideoCall() {
    // Set parameter visual layar rating sesuai dokter yang baru saja dihubungi
    document.getElementById('rate-active-name').innerText = selectedDoctorContext.name;
    document.getElementById('rate-active-spec').innerText = selectedDoctorContext.spec;
    document.getElementById('rate-active-avatar').style.backgroundImage = `url('${selectedDoctorContext.avatar}')`;
    
    // Alihkan tampilan ke Halaman Penilaian Rating Dokter
    navigateToScreen('screen-rate');
}

// SISTEM RATING INTERAKTIF LAYAR KETIGA
let currentRatingValue = 4; // default initial star view
function setRating(ratingValue) {
    currentRatingValue = ratingValue;
    const stars = document.querySelectorAll('.star');
    stars.forEach((star, index) => {
        if(index < ratingValue) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

function submitRating() {
    alert(`Terima kasih. Nilai kepuasan klinis sebesar ${currentRatingValue} bintang telah berhasil tercatat dalam sistem kendali mutu rekam medis.`);
    // Setelah submit, kembalikan user secara otomatis ke halaman utama (Home)
    setRating(4); // Reset default
    navigateToScreen('screen-home');
}

function openReportForm() {
    alert("Formulir investigasi internal dibuka. Harap berikan detail kendala komunikasi klinis atau kendala teknis jaringan Anda.");
    navigateToScreen('screen-home');
}

// Menutup modal jika area luar di-klik oleh pengguna
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}
