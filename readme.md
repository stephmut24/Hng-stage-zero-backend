# HNG Stage Zero Backend - Dynamic Profile API

A RESTful API endpoint that returns profile information along with dynamic cat facts fetched from an external API.

## 🚀 Live Demo

**API Endpoint:** ``

## 📋 Project Overview

This project is part of HNG Stage Zero tasks. It demonstrates the ability to:
- Build RESTful API endpoints
- Consume third-party APIs
- Format and return JSON responses
- Handle dynamic data and timestamps
- Implement proper error handling

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **HTTP Client:** Axios
- **Deployment:** Railway

## 📡 API Endpoints

### GET /me

Returns user profile information with a random cat fact.

**Response Format:**
```json
{
  "status": "success",
  "user": {
    "email": "stephanmugisho24@gmail.com",
    "name": "MUGISHO MUTARUSHWA Stephan",
    "stack": "Node.js/Express"
  },
  "timestamp": "2025-10-17T12:34:56.789Z",
  "fact": "Cats sleep 70% of their lives."
}
```

**Response Fields:**
- `status` - Always returns "success"
- `user.email` - User's email address
- `user.name` - User's full name
- `user.stack` - Backend technology stack
- `timestamp` - Current UTC time in ISO 8601 format
- `fact` - Random cat fact from Cat Facts API

### GET /

Health check endpoint that confirms the API is running.

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Local Development

1. **Clone the repository**
```bash
git clone https://github.com/stephmut24/Hng-stage-zero-backend.git
cd hng-stae-zero-backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the server**
```bash
npm start
```

4. **Test the endpoint**
```bash
curl http://localhost:3000/me
```

Or open in your browser: `http://localhost:3000/me`

## 📦 Dependencies

```json
{
  "express": "^4.18.2",
  "axios": "^1.6.0"
}
```

## 🌐 External API Integration

This project integrates with the **Cat Facts API**:
- Endpoint: `https://catfact.ninja/fact`
- Fetches a new random cat fact on every request
- Implements graceful error handling with fallback facts

## 🚨 Error Handling

The API includes robust error handling:
- **API Timeout:** 5-second timeout prevents hanging requests
- **Fallback Mechanism:** Returns a default cat fact if external API fails
- **Server Errors:** Returns proper error responses with status codes

## 🌍 Deployment

The application is deployed on **Railway** and automatically deploys from the main branch.

**Deployment URL:** `https://hng-stage-zero-backend-production.up.railway.app`

### Deploy Your Own

1. Fork this repository
2. Create a [Railway](https://railway.app) account
3. Create a new project from your GitHub repo
4. Railway will automatically detect and deploy the Node.js app
5. Generate a domain in Railway settings

## 📝 Project Structure

```
hng-stage-zero-backend/
├── server.js          # Main application file
├── package.json       # Project dependencies
├── .gitignore        # Git ignore rules
└── README.md         # Project documentation
└── api.rest         # Endpoints

```

## 🧪 Testing

**Manual Testing:**
```bash
# Test the profile endpoint
curl https://hng-stage-zero-backend-production.up.railway.app/me

# Expected: JSON response with status, user info, timestamp, and cat fact
```

**Validation Checklist:**
- ✅ Returns proper JSON format
- ✅ Content-Type is application/json
- ✅ Timestamp updates on each request
- ✅ Cat fact changes on each request
- ✅ All required fields are present

## 👤 Author

**Stephan MUGISHO MUTARUSHWA**
- Email: stephanemugisho24@gmail.com
- GitHub: [@stephmut24](https://github.com/stephmut24)

## 📄 License

This project is created for HNG Stage Zero tasks.

## 🔗 Related Links

- [HNG Internship](https://hng.tech/internship)
- [Cat Facts API](https://catfact.ninja/)

---

**Built with ❤️ for HNG Stage Zero**