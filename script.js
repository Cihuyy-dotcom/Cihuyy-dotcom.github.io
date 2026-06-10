// DATA STRUKTUR MEDIS SEBAGAI AKSES UTAMA POPUP TEMA KESEHATAN
let selectedDoctorContext = {
    name: "dr. Rashad Dwi Respati, Sp.M",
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
            name: "dr. Rashad Dwi Respati, Sp.M",
            spec: "Eye Specialist",
            avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=150&q=80"
        };
    } else if(categoryTitle.includes('Medicine') || categoryTitle.includes('Umum')) {
        selectedDoctorContext = {
            name: "dr. Yusuf Darmawan, Sp.PD",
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
    showCustomModal("Informasi", `Terima kasih. Nilai kepuasan klinis sebesar ${currentRatingValue} bintang telah berhasil tercatat dalam sistem kendali mutu rekam medis.`);
    // Setelah submit, kembalikan user secara otomatis ke halaman utama (Home)
    setRating(4); // Reset default
    navigateToScreen('screen-home');
}

function openReportForm() {
    showCustomModal("Informasi", "Formulir investigasi internal dibuka. Harap berikan detail kendala komunikasi klinis atau kendala teknis jaringan Anda.");
    navigateToScreen('screen-home');
}

// Menutup modal jika area luar di-klik oleh pengguna
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}


// FUNGSI AUTENTIKASI SIMULASI
function loginAction() {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById('screen-home').classList.add('active');
}

// LOGOUT
function logoutAction() {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById('screen-login').classList.add('active');
}

// NAVIGASI TAB
function switchMainTab(targetScreenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(targetScreenId).classList.add('active');
}

function showNotification(title,message){document.getElementById("notifTitle").innerText=title;document.getElementById("notifMessage").innerText=message;document.getElementById("customNotification").style.display="block";} function closeNotification(){document.getElementById("customNotification").style.display="none";} function openProfileMenu(menu){showNotification(menu,"Anda menekan menu "+menu+". Tombol aktif.");}
function showCustomModal(title,content){
document.getElementById('customTitle').innerHTML=title;
document.getElementById('customContent').innerHTML=content;
document.getElementById('customModal').style.display='block';
}
function closeCustomModal(){document.getElementById('customModal').style.display='none';}

function openProfileMenu(menu){
if(menu.includes('Riwayat')){
showCustomModal('Riwayat Rekam Medis',`
<ul><li>12 Jan 2026 - Pemeriksaan Mata</li><li>05 Feb 2026 - Kontrol Rutin</li><li>20 Mar 2026 - Pemeriksaan Lanjutan</li></ul>`);
}
else if(menu.includes('Asuransi')){
showCustomModal('Kartu Asuransi & Pembayaran',`
<div><b>BPJS Kesehatan</b><br>No: 000123456789<br>Status: Aktif</div><hr>
<div>Pembayaran Terakhir: Rp150.000 (Lunas)</div>`);
}
else{
showCustomModal('Pengaturan',`
<label><input type="checkbox" onchange="document.body.classList.toggle('dark-mode',this.checked)"> Dark Mode</label>`);
}
}

function logoutAction(){
window.location.href='login.html';
}


function openProfileMenu(menu){
 const modal=document.getElementById('profileContentModal');
 const body=document.getElementById('profileContentBody');
 if(menu.includes('Riwayat')){
  body.innerHTML=`<h2>🩺 Riwayat Rekam Medis</h2>
  <div class="timeline-card"><b>12 Jan 2026</b><p>Pemeriksaan Mata - Miopia Ringan</p></div>
  <div class="timeline-card"><b>05 Feb 2026</b><p>Kontrol Rutin - Kondisi Stabil</p></div>
  <div class="timeline-card"><b>20 Mar 2026</b><p>Pembaruan Resep Kacamata</p></div>
  <button class="close-modern-btn" onclick="closeProfileModal()">✕ Tutup</button>`;
 }
 else if(menu.includes('Asuransi')){
  body.innerHTML=`<h2 class='insurance-modal-title'>💳 Kartu Asuransi dan Riwayat Pembayaran</h2>
  <div class="insurance-card-modern">
  <h3>BPJS Kesehatan</h3>
  <p>No Peserta: 000123456789</p>
  <p>Status: Aktif</p>
  </div><div class='section-title-payment'>Riwayat Pembayaran</div><div class="payment-item">Pembayaran Konsultasi - Rp150.000 ✅</div>
  <div class="payment-item">Pembelian Obat - Rp75.000 ✅</div>
  <button class="close-modern-btn" onclick="closeProfileModal()">✕ Tutup</button>`;
 }
 else{
  body.innerHTML=`<h2>⚙️ Pengaturan</h2>
  <label><input type="checkbox" id="darkSwitch"> Dark Mode</label>
  <button class="close-modern-btn" onclick="closeProfileModal()">✕ Tutup</button>`;
  setTimeout(()=>{
   const sw=document.getElementById('darkSwitch');
   sw.checked=document.body.classList.contains('dark-mode');
   sw.onchange=function(){
    document.body.classList.toggle('dark-mode',this.checked);
    localStorage.setItem('darkmode',this.checked);
   };
  },50);
 }
 modal.style.display='flex';
}
function closeProfileModal(){document.getElementById('profileContentModal').style.display='none';}
function logoutAction(){ navigateToScreen('screen-login'); }
window.addEventListener('load',()=>{
 if(localStorage.getItem('darkmode')==='true'){document.body.classList.add('dark-mode');}
});

document.addEventListener('click',function(){
 setTimeout(()=>{
 document.querySelectorAll('.history-item,.payment-item').forEach(el=>{
   el.style.background='linear-gradient(135deg,#2563eb,#38bdf8)';
   el.style.color='#fff';
 });
 },50);
});

function showDoctorSearch(){document.getElementById('doctorSearchModal').style.display='flex';}
function closeDoctorSearch(){document.getElementById('doctorSearchModal').style.display='none';}
function filterDoctors(){let v=document.getElementById('doctorSearchInput').value.toLowerCase();document.querySelectorAll('#doctorCards .doctor-card').forEach(c=>c.style.display=c.innerText.toLowerCase().includes(v)?'flex':'none');}
function startVideoCall(n){closeDoctorSearch(); selectedDoctorContext.name=n; navigateToScreen('screen-video');}


function filterNotifTab(type,el){
 document.querySelectorAll('.noti-tab').forEach(t=>t.classList.remove('active'));
 if(el) el.classList.add('active');
 document.querySelectorAll('.modern-noti-item').forEach(item=>{
   let show=false;
   if(type==='all') show=true;
   else if(type==='unread') show=item.classList.contains('unread');
   else if(type==='reminder') show=item.classList.contains('reminder');
   item.style.display=show?'flex':'none';
 });
}

function startVideoCall(n){
 closeDoctorSearch();
 selectedDoctorContext.name=n;
 if(n.includes('Rashad')){
   selectedDoctorContext.spec='Spesialis Mata';
 } else {
   selectedDoctorContext.spec='Spesialis Penyakit Dalam';
 }
 document.getElementById('video-active-name').innerText=selectedDoctorContext.name;
 document.getElementById('video-active-spec').innerText=selectedDoctorContext.spec;
 navigateToScreen('screen-video');
}
