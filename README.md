# Room Booking System - Frontend Guide

## 📁 File Structure

```
frontend/
├── index.html                   (Home - Pilih Admin atau User)
├── admin-auth.html             (Admin Login/Register)
├── admin-auth.js
├── admin-dashboard.html        (Admin - Manage bookings, create accounts)
├── admin-dashboard.js
├── user-type-select.html       (Pilih Dosen atau Mahasiswa)
├── user-type-select.js
├── dosen-login.html            (Dosen Login)
├── dosen-login.js
├── dosen-dashboard.html        (Dosen Dashboard)
├── dosen-dashboard.js
├── mahasiswa-login.html        (Mahasiswa Login)
├── mahasiswa-login.js
├── mahasiswa-dashboard.html    (Mahasiswa Dashboard)
├── mahasiswa-dashboard.js
└── README.md
```

## 🚀 Application Flow

```
┌──────────────────────────────────┐
│      index.html (Home)           │
│  Pilih ADMIN atau USER           │
└────────┬─────────────────────────┘
         │
    ┌────┴────┐
    │          │
    │          │
┌───▼────────────────────┐    ┌──────────────────────────────┐
│ ADMIN PATH              │    │ USER PATH                    │
├─────────────────────────┤    ├──────────────────────────────┤
│ 1. admin-auth.html      │    │ 1. user-type-select.html     │
│    (Login/Register)     │    │    (Pilih Dosen/Mahasiswa)  │
│                         │    │                              │
│ 2. admin-dashboard.html │    ├─────────┬──────────────────┤
│    - Manage bookings    │    │         │                  │
│    - Create Dosen acc   │    │         │                  │
│    - Create Mahasiswa   │    ┌─▼──┐  ┌─▼──────────────┐   │
│      acc                │    │DOSEN   │  MAHASISWA     │   │
│                         │    │PATH    │  PATH          │   │
└─────────────────────────┘    │       │                │   │
                               ├───────┼────────────────┤   │
                               │dosen- │mahasiswa-      │   │
                               │login  │login.html      │   │
                               │.html  │                │   │
                               │       │                │   │
                               ├───────┼────────────────┤   │
                               │dosen- │mahasiswa-      │   │
                               │dash   │dashboard.html  │   │
                               │board  │                │   │
                               │.html  │                │   │
                               └───────┴────────────────┘   │
                               │
                               └──────────────────────────────┘
```

## 🔐 Authentication & Data Storage

### Data disimpan di localStorage:

**Admins:**
```
id, name, email, password
```

**Dosens:**
```
id, name, email, password, createdBy (admin_id)
```

**Mahasiswas:**
```
id, name, email, password, createdBy (admin_id)
```

**Current Session:**
```
currentUser: { id, name, email, role: 'admin|dosen|mahasiswa' }
currentRole: 'admin|dosen|mahasiswa'
```

## 👨‍💼 Admin Panel

**Access:** Login/Register via admin-auth.html

**Features di Admin Dashboard:**
1. **📋 Booking Management**
   - Lihat semua booking dari semua user
   - Approve/Reject booking requests
   - Melihat status semua booking

2. **👨‍🏫 Dosen Account Management**
   - Buat akun dosen baru
   - Auto-generate password atau input manual
   - Lihat daftar semua dosen
   - Hapus dosen dari sistem

3. **👨‍🎓 Mahasiswa Account Management**
   - Buat akun mahasiswa baru
   - Auto-generate password atau input manual
   - Lihat daftar semua mahasiswa
   - Hapus mahasiswa dari sistem

## 👨‍🏫 Dosen Dashboard

**Access:** Login dengan email & password yang dibuat admin

**Features:**
- ✅ Lihat hanya booking sendiri
- ✅ Submit permintaan booking ruangan baru
- ✅ Set tanggal mulai & selesai
- ✅ Hapus booking
- ✅ Lihat status approval dari admin (Pending/Approved/Rejected)

## 👨‍🎓 Mahasiswa Dashboard

**Access:** Login dengan email & password yang dibuat admin

**Features:**
- ✅ Lihat hanya booking sendiri
- ✅ Submit permintaan booking ruangan baru
- ✅ Set tanggal mulai & selesai
- ✅ Hapus booking
- ✅ Lihat status approval dari admin (Pending/Approved/Rejected)

## 🔗 API Integration

Backend API endpoints (default: `http://localhost:5242`):

```
GET    /api/RoomBookings              - Get all bookings
GET    /api/RoomBookings/{id}         - Get specific booking
POST   /api/RoomBookings              - Create new booking
PUT    /api/RoomBookings/{id}         - Update booking details
PUT    /api/RoomBookings/{id}/status  - Update booking status
DELETE /api/RoomBookings/{id}         - Delete booking
```

**Mengubah API URL:**
- Edit `const apiUrl` di:
  - `admin-dashboard.js`
  - `dosen-dashboard.js`
  - `mahasiswa-dashboard.js`

## 🎨 Design Features

- Modern, clean UI dengan gradient headers berbeda per role
- Responsive design (mobile-friendly)
- Color-coded status badges (Pending=Orange, Approved=Green, Rejected=Red)
- Smooth transitions & hover effects
- Form validation dengan error messages
- Admin interface dengan tab navigation

## 📝 Cara Testing

### Step 1: Admin Setup
```
1. Buka http://localhost:5000/frontend/index.html
2. Klik card "Admin" → Ke admin-auth.html
3. Pilih tab "Daftar" → Register akun admin baru
   Email: admin@test.com
   Password: admin123
4. Klik tab "Login" → Login dengan akun yang baru
5. Di admin-dashboard.html, go to tab "👨‍🏫 Dosen"
6. Create beberapa Dosen:
   Email: dosen1@kampus.ac.id
   Password: dosen123
7. Go to tab "👨‍🎓 Mahasiswa"
8. Create beberapa Mahasiswa:
   Email: mahasiswa1@kampus.ac.id
   Password: mahasiswa123
```

### Step 2: Dosen Login & Submit Booking
```
1. Buka index.html baru (incognito window)
2. Klik card "User" → Pilih "Dosen"
3. Login dengan:
   Email: dosen1@kampus.ac.id
   Password: dosen123
4. Di dosen-dashboard.html submit booking:
   Room ID: 101
   Keperluan: Mengajar Kelas B
   Tanggal Mulai: [pilih datetime]
   Tanggal Selesai: [pilih datetime]
5. Klik "Ajukan" button
```

### Step 3: Admin Approve Booking
```
1. Kembali ke tab admin
2. Go to tab "📋 Booking"
3. Lihat booking dari dosen yang baru diajukan
4. Klik "Approve" untuk approve
5. Atau klik "Reject" untuk reject
```

### Step 4: Dosen Check Status
```
1. Kembali ke tab dosen
2. Klik "Refresh" button
3. Lihat status berubah dari "Pending" ke "Approved/Rejected"
```

### Step 5: Mahasiswa Test (Optional)
```
1. Buka window baru (incognito)
2. Masuk sebagai mahasiswa dengan credential yang di-create admin
3. Repeat booking submission process
```

## ⚠️ Important Notes

- **Password Storage:** Password disimpan plain-text di localStorage (development only). Gunakan hashing untuk production.
- **Session Management:** Tidak ada session timeout. Logout untuk clear session.
- **Data Persistence:** Semua data akan hilang jika clear browser cache. Integrate dengan database untuk production.
- **CORS:** Backend sudah dikonfigurasi untuk allow CORS requests dari frontend.
- **Backend:** Pastikan backend running di port 5242 (atau update apiUrl di semua JS file)
- **Auto-generate Password:** Default generate 8 karakter random. Bisa di-override di form admin.

## 🔄 Future Enhancements

- [ ] Database integration (replace localStorage)
- [ ] JWT token authentication
- [ ] Password hashing (bcrypt)
- [ ] Email notifications
- [ ] Room management UI di admin
- [ ] Booking calendar view
- [ ] User profile management
- [ ] Audit logs
- [ ] Session expiry & refresh tokens
- [ ] Password reset via email
- [ ] File upload (bukti/lampiran)
- [ ] Notifications & bell icon


## 🚀 Flow Aplikasi

```
index.html
    ↓
auth.html (Login/Register)
    ↓
role-select.html (Pilih Admin/User)
    ↓
admin.html (Admin Dashboard) ← Manage & validate bookings
    OR
user.html (User Dashboard) ← Submit & view own bookings
```

## 🔐 Authentication

- **Penyimpanan User**: Menggunakan `localStorage` (untuk development)
- **Session**: Disimpan di `currentUser` dan `currentRole` localStorage key
- **Logout**: Bersihkan session dan kembali ke auth.html

### Sample User untuk Testing:
Daftar terlebih dahulu atau gunakan:
- Email: `test@email.com`
- Password: `password123`

## 👨‍💼 Admin Dashboard

Features:
- ✅ View all bookings
- ✅ Approve/Reject bookings
- ✅ Create new bookings manually
- ✅ Filter by status
- ✅ Refresh data

Akses: Harus login sebagai Admin role

## 👤 User Dashboard

Features:
- ✅ View only own bookings
- ✅ Submit new booking requests
- ✅ Set date range untuk booking
- ✅ Delete own bookings (pending only)
- ✅ See approval status

Akses: Harus login sebagai User role

## 🔗 API Integration

Backend API (default: `http://localhost:5242`):
- `GET /api/RoomBookings` - List all bookings
- `POST /api/RoomBookings` - Create booking
- `PUT /api/RoomBookings/{id}/status` - Update status
- `DELETE /api/RoomBookings/{id}` - Delete booking

Untuk mengubah port, edit `const apiUrl` di `admin.js` dan `user.js`

## 🎨 Design Features

- Modern, clean UI dengan gradient headers
- Responsive design (mobile-friendly)
- Color-coded status badges
- Smooth transitions & hover effects
- Form validation & error messages

## 📝 Testing Steps

1. Buka `http://localhost:5000/frontend/index.html` (atau path ke folder frontend)
2. Register akun baru
3. Login dengan kredensial yang baru
4. Pilih role (Admin atau User)
5. Explore fitur sesuai role

### Admin Test:
- Buat beberapa booking
- Approve/Reject untuk test status changes

### User Test:
- Submit booking request baru
- Lihat hanya booking sendiri
- Cek status perubahan

## ⚠️ Important Notes

- **Data Persistence**: Semua data user disimpan di localStorage, akan hilang kalau clear browser cache
- **CORS**: Backend sudah config CORS untuk allow frontend requests
- **Development**: Gunakan localStorage untuk auth sederhana, gunakan JWT untuk production
- **Backend Running**: Pastikan backend running di port 5242 (atau sesuaikan apiUrl)

## 🔄 Future Improvements

- [ ] Database integration (replace in-memory storage)
- [ ] JWT authentication
- [ ] Email notifications
- [ ] Room management UI
- [ ] Booking calendar view
- [ ] User profile management
- [ ] Audit logs
