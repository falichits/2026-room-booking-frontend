const apiUrl = "http://localhost:5242/api/RoomBookings";

function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('currentRole');
    window.location.href = 'auth.html';
}

function checkAuth() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const role = localStorage.getItem('currentRole');
    
    if (!user || role !== 'user') {
        window.location.href = 'auth.html';
        return null;
    }
    
    document.getElementById('userName').textContent = user.name;
    return user;
}

function formatStatus(s) {
    if (!s) return '';
    const lower = s.toString().toLowerCase();
    if (lower.includes('approve')) return `<span class="status approved">Approved</span>`;
    if (lower.includes('reject')) return `<span class="status rejected">Rejected</span>`;
    return `<span class="status pending">${s}</span>`;
}

async function loadUserBookings() {
    try {
        const user = JSON.parse(localStorage.getItem('currentUser'));
        const res = await fetch(apiUrl);
        const data = await res.json();

        const table = document.getElementById("bookingTable");
        const empty = document.getElementById('emptyState');
        table.innerHTML = "";

        // Filter hanya booking dari user saat ini
        const userBookings = data.filter(b => {
            const peminjam = b.peminjam ?? b.Peminjam;
            return peminjam === user.name;
        });

        if (!userBookings || userBookings.length === 0) {
            empty.style.display = 'block';
            return;
        }

        empty.style.display = 'none';

        userBookings.forEach(b => {
            const id = b.id ?? b.Id;
            const roomId = b.roomId ?? b.RoomId;
            const keperluan = b.keperluan ?? b.Keperluan;
            const status = b.status ?? b.Status;

            table.innerHTML += `
            <tr>
                <td>${id}</td>
                <td>${roomId}</td>
                <td>${keperluan}</td>
                <td>${formatStatus(status)}</td>
                <td>
                    <button class="delete-btn" onclick="hapusBooking(${id})">Hapus</button>
                </td>
            </tr>`;
        });
    } catch (err) {
        console.error('Error loading bookings:', err);
    }
}

async function ajukanBooking() {
    const roomVal = document.getElementById("userRoomId").value;
    const keperluanVal = document.getElementById("userKeperluan").value.trim();
    const tglMulai = document.getElementById("userTglMulai").value;
    const tglSelesai = document.getElementById("userTglSelesai").value;
    const user = JSON.parse(localStorage.getItem('currentUser'));

    if (!roomVal || !keperluanVal || !tglMulai || !tglSelesai) {
        alert('Semua field harus diisi');
        return;
    }

    if (new Date(tglMulai) >= new Date(tglSelesai)) {
        alert('Tanggal selesai harus lebih besar dari tanggal mulai');
        return;
    }

    const data = {
        roomId: parseInt(roomVal),
        peminjam: user.name,
        keperluan: keperluanVal,
        tanggalMulai: new Date(tglMulai).toISOString(),
        tanggalSelesai: new Date(tglSelesai).toISOString()
    };

    try {
        const res = await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        if (res.ok) {
            alert('Booking berhasil diajukan! Admin akan mereview permintaan Anda.');
            clearUserForm();
            loadUserBookings();
        } else {
            alert('Gagal mengajukan booking');
        }
    } catch (err) {
        console.error('Error creating booking:', err);
        alert('Terjadi kesalahan: ' + err.message);
    }
}

async function hapusBooking(id) {
    if (!confirm('Yakin ingin menghapus booking ini?')) {
        return;
    }

    try {
        const res = await fetch(`${apiUrl}/${id}`, {
            method: "DELETE"
        });

        if (res.ok) {
            alert('Booking berhasil dihapus');
            loadUserBookings();
        } else {
            alert('Gagal menghapus booking');
        }
    } catch (err) {
        console.error('Error deleting booking:', err);
        alert('Gagal menghapus booking');
    }
}

function clearUserForm() {
    document.getElementById('userRoomId').value = '';
    document.getElementById('userKeperluan').value = '';
    document.getElementById('userTglMulai').value = '';
    document.getElementById('userTglSelesai').value = '';
}

// Check auth and load data
checkAuth();
loadUserBookings();
