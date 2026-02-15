const apiUrl = "http://localhost:5242/api/RoomBookings";

function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('currentRole');
    window.location.href = 'auth.html';
}

function checkAuth() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const role = localStorage.getItem('currentRole');
    
    if (!user || role !== 'admin') {
        window.location.href = 'auth.html';
        return null;
    }
    
    document.getElementById('adminName').textContent = user.name;
    return user;
}

function formatStatus(s) {
    if (!s) return '';
    const lower = s.toString().toLowerCase();
    if (lower.includes('approve')) return `<span class="status approved">Approved</span>`;
    if (lower.includes('reject')) return `<span class="status rejected">Rejected</span>`;
    return `<span class="status pending">${s}</span>`;
}

async function loadData() {
    try {
        const res = await fetch(apiUrl);
        const data = await res.json();

        const table = document.getElementById("bookingTable");
        const empty = document.getElementById('emptyState');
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
                <td>${roomId}</td>
                <td>${peminjam}</td>
                <td>${keperluan}</td>
                <td>${formatStatus(status)}</td>
                <td>
                    <button class="action-btn approve-btn" onclick="ubahStatus(${id}, 'Approved')">Approve</button>
                    <button class="action-btn reject-btn" onclick="ubahStatus(${id}, 'Rejected')">Reject</button>
                </td>
            </tr>`;
        });
    } catch (err) {
        console.error('Error loading bookings:', err);
    }
}

async function tambahBooking() {
    const roomVal = document.getElementById("roomId").value;
    const peminjamVal = document.getElementById("peminjam").value.trim();
    const keperluanVal = document.getElementById("keperluan").value.trim();

    if (!roomVal || !peminjamVal) {
        alert('Isi Room ID dan Nama Peminjam terlebih dahulu');
        return;
    }

    const data = {
        roomId: parseInt(roomVal),
        peminjam: peminjamVal,
        keperluan: keperluanVal,
        tanggalMulai: new Date().toISOString(),
        tanggalSelesai: new Date().toISOString()
    };

    try {
        await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        clearForm();
        loadData();
    } catch (err) {
        console.error('Error creating booking:', err);
        alert('Gagal membuat booking');
    }
}

function clearForm() {
    document.getElementById('roomId').value = '';
    document.getElementById('peminjam').value = '';
    document.getElementById('keperluan').value = '';
}

async function ubahStatus(id, status) {
    try {
        await fetch(`${apiUrl}/${id}/status`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(status)
        });

        loadData();
    } catch (err) {
        console.error('Error updating status:', err);
        alert('Gagal mengubah status');
    }
}

// Check auth and load data
checkAuth();
loadData();
