function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('currentRole');
    window.location.href = 'auth.html';
}

function selectRole(role) {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        window.location.href = 'auth.html';
        return;
    }

    localStorage.setItem('currentRole', role);

    if (role === 'admin') {
        window.location.href = 'admin.html';
    } else {
        window.location.href = 'user.html';
    }
}

// Check if user is logged in
function checkAuth() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        window.location.href = 'auth.html';
        return null;
    }
    document.getElementById('userName').textContent = `Halo, ${user.name}`;
    return user;
}

checkAuth();
