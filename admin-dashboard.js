const apiUrl = "http://localhost:5242/api/RoomBookings";

function checkAuth() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const role = localStorage.getItem('currentRole');
    
    if (!user || role !== 'admin') {
        window.location.href = 'index.html';
        return null;
    }
    
    document.getElementById('adminBadge').textContent = `👨‍💼 ${user.name}`;
    return user;
}

function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('currentRole');
    window.location.href = 'index.html';
}

function switchTab(tab) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
    document.getElementById(tab).classList.add('active');
    event.target.classList.add('active');
    
    if (tab === 'bookings') loadBookings();
    else if (tab === 'dosens') loadDosens();
    else if (tab === 'mahasiswas') loadMahasiswas();
}

function formatStatus(s) {
    if (!s) return '';
    const lower = s.toString().toLowerCase();
    if (lower.includes('approve')) return `<span class="status approved">Approved</span>`;
    if (lower.includes('reject')) return `<span class="status rejected">Rejected</span>`;
    return `<span class="status pending">${s}</span>`;
}

async function loadBookings() {
    try {
        const res = await fetch(apiUrl);
        const data = await res.json();

        const table = document.getElementById("bookingTable");
        const empty = document.getElementById('bookingEmpty');
        table.innerHTML = "";

        if (!data || data.length === 0) {
            empty.style.display = 'block';
            return;
        }

        empty.style.display = 'none';

        data.forEach(b => {
            const id = b.id ?? b.Id;
            const roomId = b.roomId ?? b.RoomId;
            const peminjam = b.peminjam ?? b.Peminjam;
            const keperluan = b.keperluan ?? b.Keperluan;
            const status = b.status ?? b.Status;

            table.innerHTML += `
            <tr>
                <td>${id}</td>
                <td>${peminjam}</td>
                <td>${roomId}</td>
                <td>${keperluan}</td>
                <td>${formatStatus(status)}</td>
                <td>
                    <button class="action-btn" onclick="updateStatus(${id}, 'Approved')">Approve</button>
                    <button class="action-btn" onclick="updateStatus(${id}, 'Rejected')">Reject</button>
                </td>
            </tr>`;
        });
    } catch (err) {
        console.error('Error loading bookings:', err);
    }
}

async function updateStatus(id, status) {
    try {
        await fetch(`${apiUrl}/${id}/status`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(status)
        });
        loadBookings();
    } catch (err) {
        console.error('Error updating status:', err);
    }
}

// Dosen Functions
function createDosen() {
    const name = document.getElementById('dosenName').value.trim();
    const email = document.getElementById('dosenEmail').value.trim();
    let password = document.getElementById('dosenPassword').value;

    const msg = document.getElementById('dosenMsg');
    msg.innerHTML = '';

    if (!name || !email) {
        msg.innerHTML = '<div class="msg error">Nama dan email harus diisi</div>';
        return;
    }

    if (!email.includes('@')) {
        msg.innerHTML = '<div class="msg error">Email tidak valid</div>';
        return;
    }

    if (!password) {
        password = Math.random().toString(36).slice(2, 10).toUpperCase();
    }

    const dosens = JSON.parse(localStorage.getItem('dosens') || '[]');
    if (dosens.some(d => d.email === email)) {
        msg.innerHTML = '<div class="msg error">Email sudah terdaftar</div>';
        return;
    }

    const admin = JSON.parse(localStorage.getItem('currentUser'));
    const newDosen = {
        id: Date.now(),
        name: name,
        email: email,
        password: password,
        createdBy: admin.id
    };

    dosens.push(newDosen);
    localStorage.setItem('dosens', JSON.stringify(dosens));

    msg.innerHTML = `<div class="msg success">✓ Akun dosen berhasil dibuat!<br><strong>Email:</strong> ${email}<br><strong>Password:</strong> ${password}</div>`;
    
    setTimeout(() => {
        document.getElementById('dosenName').value = '';
        document.getElementById('dosenEmail').value = '';
        document.getElementById('dosenPassword').value = '';
        loadDosens();
    }, 1500);
}

function loadDosens() {
    const dosens = JSON.parse(localStorage.getItem('dosens') || '[]');
    const table = document.getElementById('dosenTable');
    const empty = document.getElementById('dosenEmpty');

    table.innerHTML = '';

    if (dosens.length === 0) {
        empty.style.display = 'block';
        return;
    }

    empty.style.display = 'none';

    dosens.forEach(d => {
        table.innerHTML += `
        <tr>
            <td>${d.name}</td>
            <td>${d.email}</td>
            <td>
                <button class="action-btn" onclick="deleteDosen(${d.id})">Hapus</button>
            </td>
        </tr>`;
    });
}

function deleteDosen(id) {
    if (!confirm('Yakin ingin menghapus dosen ini?')) return;
    
    let dosens = JSON.parse(localStorage.getItem('dosens') || '[]');
    dosens = dosens.filter(d => d.id !== id);
    localStorage.setItem('dosens', JSON.stringify(dosens));
    loadDosens();
}

// Mahasiswa Functions
function createMahasiswa() {
    const name = document.getElementById('mahasiswaName').value.trim();
    const email = document.getElementById('mahasiswaEmail').value.trim();
    let password = document.getElementById('mahasiswaPassword').value;

    const msg = document.getElementById('mahasiswaMsg');
    msg.innerHTML = '';

    if (!name || !email) {
        msg.innerHTML = '<div class="msg error">Nama dan email harus diisi</div>';
        return;
    }

    if (!email.includes('@')) {
        msg.innerHTML = '<div class="msg error">Email tidak valid</div>';
        return;
    }

    if (!password) {
        password = Math.random().toString(36).slice(2, 10).toUpperCase();
    }

    const mahasiswas = JSON.parse(localStorage.getItem('mahasiswas') || '[]');
    if (mahasiswas.some(m => m.email === email)) {
        msg.innerHTML = '<div class="msg error">Email sudah terdaftar</div>';
        return;
    }

    const admin = JSON.parse(localStorage.getItem('currentUser'));
    const newMahasiswa = {
        id: Date.now(),
        name: name,
        email: email,
        password: password,
        createdBy: admin.id
    };

    mahasiswas.push(newMahasiswa);
    localStorage.setItem('mahasiswas', JSON.stringify(mahasiswas));

    msg.innerHTML = `<div class="msg success">✓ Akun mahasiswa berhasil dibuat!<br><strong>Email:</strong> ${email}<br><strong>Password:</strong> ${password}</div>`;
    
    setTimeout(() => {
        document.getElementById('mahasiswaName').value = '';
        document.getElementById('mahasiswaEmail').value = '';
        document.getElementById('mahasiswaPassword').value = '';
        loadMahasiswas();
    }, 1500);
}

function loadMahasiswas() {
    const mahasiswas = JSON.parse(localStorage.getItem('mahasiswas') || '[]');
    const table = document.getElementById('mahasiswaTable');
    const empty = document.getElementById('mahasiswaEmpty');

    table.innerHTML = '';

    if (mahasiswas.length === 0) {
        empty.style.display = 'block';
        return;
    }

    empty.style.display = 'none';

    mahasiswas.forEach(m => {
        table.innerHTML += `
        <tr>
            <td>${m.name}</td>
            <td>${m.email}</td>
            <td>
                <button class="action-btn" onclick="deleteMahasiswa(${m.id})">Hapus</button>
            </td>
        </tr>`;
    });
}

function deleteMahasiswa(id) {
    if (!confirm('Yakin ingin menghapus mahasiswa ini?')) return;
    
    let mahasiswas = JSON.parse(localStorage.getItem('mahasiswas') || '[]');
    mahasiswas = mahasiswas.filter(m => m.id !== id);
    localStorage.setItem('mahasiswas', JSON.stringify(mahasiswas));
    loadMahasiswas();
}

checkAuth();
loadBookings();
