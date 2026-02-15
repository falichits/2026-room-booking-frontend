function selectUserType(type) {
    localStorage.setItem('userType', type);
    
    if (type === 'dosen') {
        window.location.href = 'dosen-login.html';
    } else if (type === 'mahasiswa') {
        window.location.href = 'mahasiswa-login.html';
    }
}
