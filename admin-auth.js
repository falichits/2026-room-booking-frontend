function switchTab(tab) {
    document.getElementById('loginTab').style.display = tab === 'login' ? 'block' : 'none';
    document.getElementById('registerTab').style.display = tab === 'register' ? 'block' : 'none';
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
}

function showError(elementId, msg) {
    const el = document.getElementById(elementId);
    el.textContent = msg;
    el.style.display = 'block';
}

function showSuccess(elementId, msg) {
    const el = document.getElementById(elementId);
    el.textContent = msg;
    el.style.display = 'block';
}

function handleAdminLogin() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    document.getElementById('loginError').style.display = 'none';
    document.getElementById('loginSuccess').style.display = 'none';

    if (!email || !password) {
        showError('loginError', 'Email dan password harus diisi');
        return;
    }

    if (!email.includes('@')) {
        showError('loginError', 'Email tidak valid');
        return;
    }

    const admins = JSON.parse(localStorage.getItem('admins') || '[]');
    const admin = admins.find(a => a.email === email && a.password === password);

    if (!admin) {
        showError('loginError', 'Email atau password salah');
        return;
    }

    localStorage.setItem('currentUser', JSON.stringify({
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: 'admin'
    }));
    localStorage.setItem('currentRole', 'admin');

    showSuccess('loginSuccess', 'Login berhasil! Tunggu sebentar...');
    setTimeout(() => {
        window.location.href = 'admin-dashboard.html';
    }, 1000);
}

function handleAdminRegister() {
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirm').value;

    document.getElementById('regError').style.display = 'none';
    document.getElementById('regSuccess').style.display = 'none';

    if (!name || !email || !password || !confirm) {
        showError('regError', 'Semua field harus diisi');
        return;
    }

    if (!email.includes('@')) {
        showError('regError', 'Email tidak valid');
        return;
    }

    if (password.length < 6) {
        showError('regError', 'Password minimal 6 karakter');
        return;
    }

    if (password !== confirm) {
        showError('regError', 'Password tidak cocok');
        return;
    }

    const admins = JSON.parse(localStorage.getItem('admins') || '[]');
    if (admins.some(a => a.email === email)) {
        showError('regError', 'Email sudah terdaftar');
        return;
    }

    const newAdmin = {
        id: Date.now(),
        name: name,
        email: email,
        password: password
    };

    admins.push(newAdmin);
    localStorage.setItem('admins', JSON.stringify(admins));

    showSuccess('regSuccess', 'Registrasi berhasil! Silakan login.');
    
    setTimeout(() => {
        document.getElementById('regName').value = '';
        document.getElementById('regEmail').value = '';
        document.getElementById('regPassword').value = '';
        document.getElementById('regConfirm').value = '';
        document.querySelector('.tab').click();
    }, 1500);
}
