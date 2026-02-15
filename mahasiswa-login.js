function showError(msg) {
    const el = document.getElementById('loginError');
    el.textContent = msg;
    el.style.display = 'block';
}

function showSuccess(msg) {
    const el = document.getElementById('loginSuccess');
    el.textContent = msg;
    el.style.display = 'block';
}

function handleMahasiswaLogin() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    document.getElementById('loginError').style.display = 'none';
    document.getElementById('loginSuccess').style.display = 'none';

    if (!email || !password) {
        showError('Email dan password harus diisi');
        return;
    }

    if (!email.includes('@')) {
        showError('Email tidak valid');
        return;
    }

    const mahasiswas = JSON.parse(localStorage.getItem('mahasiswas') || '[]');
    const mahasiswa = mahasiswas.find(m => m.email === email && m.password === password);

    if (!mahasiswa) {
        showError('Email atau password salah');
        return;
    }

    localStorage.setItem('currentUser', JSON.stringify({
        id: mahasiswa.id,
        name: mahasiswa.name,
        email: mahasiswa.email,
        role: 'mahasiswa'
    }));
    localStorage.setItem('currentRole', 'mahasiswa');

    showSuccess('Login berhasil! Tunggu sebentar...');
    setTimeout(() => {
        window.location.href = 'mahasiswa-dashboard.html';
    }, 1000);
}
