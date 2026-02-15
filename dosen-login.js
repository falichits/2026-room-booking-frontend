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

function handleDosenLogin() {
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

    const dosens = JSON.parse(localStorage.getItem('dosens') || '[]');
    const dosen = dosens.find(d => d.email === email && d.password === password);

    if (!dosen) {
        showError('Email atau password salah');
        return;
    }

    localStorage.setItem('currentUser', JSON.stringify({
        id: dosen.id,
        name: dosen.name,
        email: dosen.email,
        role: 'dosen'
    }));
    localStorage.setItem('currentRole', 'dosen');

    showSuccess('Login berhasil! Tunggu sebentar...');
    setTimeout(() => {
        window.location.href = 'dosen-dashboard.html';
    }, 1000);
}
