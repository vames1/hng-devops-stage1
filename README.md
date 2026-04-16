# HNG DevOps Stage 1 — Personal API

**HNG Username:** Vamesvic  
**Track:** DevOps  
**Stage:** 1

---

## Live Deployment

**Base URL:** http://vamesvic-hng.mooo.com

---

## What This Is

A minimal REST API built with Node.js and Express, deployed on an AWS EC2 instance behind an Nginx reverse proxy. The app runs as a persistent systemd service.

---

## Endpoints

### `GET /`
Returns a JSON confirmation that the API is running.

**Response:**
```json
{
  "message": "API is running"
}
```

### `GET /health`
Health check endpoint.

**Response:**
```json
{
  "message": "healthy"
}
```

### `GET /me`
Returns the author's personal details.

**Response:**
```json
{
  "name": "Victor Oluwaseyi Akindiose",
  "email": "victoroluwaseyi2018@gmail.com",
  "github": "https://github.com/vames1"
}
```

All endpoints return `Content-Type: application/json` and HTTP status `200`.

---

## Run Locally

### Prerequisites
- Node.js v18+
- npm

### Steps

```bash
git clone https://github.com/vames1/hng-devops-stage1.git
cd hng-devops-stage1
npm install
npm start
```

The API will be available at `http://localhost:3000`.

Test each endpoint:
```bash
curl http://localhost:3000/
curl http://localhost:3000/health
curl http://localhost:3000/me
```

---

## Deployment (VPS + Nginx)

### 1. Clone on server

```bash
git clone https://github.com/vames1/hng-devops-stage1.git
cd hng-devops-stage1
npm install --omit=dev
```

### 2. Install systemd service

```bash
sudo cp hng-stage1.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable hng-stage1
sudo systemctl start hng-stage1
sudo systemctl status hng-stage1
```

> **Note:** Edit `hng-stage1.service` to set `User=` and `WorkingDirectory=` to match your server user and path.

### 3. Configure Nginx

```bash
sudo cp nginx.conf /etc/nginx/sites-available/hng-stage1
sudo ln -s /etc/nginx/sites-available/hng-stage1 /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

## Author

**Victor Oluwaseyi Akindiose**  
Cloud Engineer | Lagos, Nigeria  
- GitHub: https://github.com/vames1
- Email: victoroluwaseyi2018@gmail.com
