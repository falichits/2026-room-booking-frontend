const apiUrl = "http://localhost:5242/api/RoomBookings";

function formatStatus(s) {
    if (!s) return '';
    const lower = s.toLowerCase();
    if (lower.includes('approve')) return "Approved";
    if (lower.includes('reject')) return "Rejected";
    return "Pending";
}

async function loadData() {

    const res = await fetch(apiUrl);
    const data = await res.json();

    const table = document.getElementById("bookingTable");
    table.innerHTML = "";

    data.forEach(b => {

        const id = b.id;
        const roomId = b.roomId;
        const peminjam = b.borrowerName;
        const status = b.status;

        table.innerHTML += `
        <tr>

        <td>${id}</td>

        <td>${roomId}</td>

        <td>${peminjam}</td>

        <td>${status}</td>

        <td>

        <button onclick="ubahStatus(${id}, 'Approved')">Approve</button>

        <button onclick="ubahStatus(${id}, 'Rejected')">Reject</button>

        </td>

        </tr>`;
    });
}

async function tambahBooking() {

    const data = {

        roomId: parseInt(document.getElementById("roomId").value),

        borrowerName: document.getElementById("peminjam").value,

        date: new Date().toISOString()

    };

    await fetch(apiUrl, {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify(data)

    });

    loadData();
}

async function ubahStatus(id, status) {

    await fetch(`${apiUrl}/${id}/status`, {

        method: "PUT",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify({

            status: status

        })

    });

    loadData();
}

loadData();
