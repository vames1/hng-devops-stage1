# HNG DevOps Stage 1 — Personal API

**HNG Username:** Vamesvic
**Track:** DevOps
**Stage:** 1

---

## 🌐 Live URL

- **Base URL:** https://vamesvic-hng.mooo.com

---

## 📋 What This Project Is

A simple REST API built with Node.js and Express, deployed on an AWS EC2 server behind an Nginx reverse proxy with SSL. The API runs persistently using systemd.

---

## 🚀 How to Run Locally

**1. Clone the repository:**
```bash
git clone https://github.com/vames1/hng-devops-stage1.git
cd hng-devops-stage1
```

**2. Install dependencies:**
```bash
npm install
```

**3. Start the server:**
```bash
npm start
```

**4. Test the endpoints:**
```bash
curl http://localhost:3000/
curl http://localhost:3000/health
curl http://localhost:3000/me
```

---

## 📡 API Endpoints

### GET /
Returns API status.

**Response:**
```json
{
  "message": "API is running"
}
```

### GET /health
Returns health status.

**Response:**
```json
{
  "message": "healthy"
}
```

### GET /me
Returns personal information.

**Response:**
```json
{
  "name": "Victor Oluwaseyi Akindiose",
  "email": "victoroluwaseyi2018@gmail.com",
  "github": "https://github.com/vames1"
}
```

---

## 🏗️ Deployment Architecture
---

## 🔧 Deployment Details

| Component | Details |
|-----------|---------|
| **Server** | AWS EC2 Amazon Linux 2 |
| **Runtime** | Node.js 16 via nvm |
| **Web Server** | Nginx reverse proxy |
| **SSL** | Let's Encrypt via Certbot |
| **Process Manager** | systemd |
| **Domain** | vamesvic-hng.mooo.com |

---

## 📁 Project Structure
---

## 👨‍💻 Author

**Victor Oluwaseyi Akindiose**
Cloud Engineer | Lagos, Nigeria
- 🌍 Portfolio: https://vames1.github.io
- 🐙 GitHub: https://github.com/vames1
- 📧 Email: victoroluwaseyi2018@gmail.com
