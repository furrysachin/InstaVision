# InstaVision

InstaVision is a social photo-sharing application with user authentication, posts, and chat functionality. The backend is built with Express and MongoDB, with ImageKit for image handling and Google GenAI dependencies for AI-related features.

## Implemented backend structure

- **Authentication:** routes mounted at `/auth`.
- **Posts:** post routes mounted at `/posts`.
- **Chat:** chat routes mounted at `/chat`.
- **Image handling:** Multer and ImageKit packages are included in the backend.
- **Real-time capability:** Socket.IO is included in the backend dependencies.
- **Data and security:** Mongoose, JWT, cookie-parser, bcrypt/bcryptjs, and express-validator are included in the backend stack.

The Express application exposes a root route at `/` that returns an API welcome response. Feature details and request payloads should be read from the route/controller implementation rather than assumed from this overview.

## Tech stack

- **Backend:** Node.js, Express 5
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT, cookies, bcrypt
- **Media:** Multer, ImageKit
- **Realtime:** Socket.IO
- **AI integration dependency:** Google GenAI SDK
- **Frontend:** React + Vite (see the frontend directory)

## Repository layout

```text
InstaVision/
├── backend/
│   ├── src/
│   │   ├── routes/       # Auth, posts and chat routes
│   │   ├── controllers/  # Request handlers
│   │   ├── models/       # Mongoose models
│   │   ├── middlewares/  # Request/auth middleware
│   │   ├── services/     # External service integrations
│   │   ├── app.js        # Express app and route mounting
│   │   └── server.js     # Server startup
│   └── package.json
├── frontend/
│   └── src/              # React application
└── README.md
```

## Run locally

### Backend

```bash
cd backend
npm install
```

Configure the environment variables required by the backend integrations in a local `.env` file. Use the names referenced in the backend configuration files; never commit credentials.

Start the API:

```bash
npm run dev
``

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
``

Use the Vite URL printed in the terminal. Configure the frontend API base URL to point to the local backend if required by the client configuration.

## Security

Keep database credentials, JWT secrets, ImageKit credentials, and AI provider keys in environment variables. Do not commit `.env` files or real secrets.

## Author

**Sachin Kumar** · [GitHub](https://github.com/furrysachin) · [LinkedIn](https://www.linkedin.com/in/sachin-kumar-3476aa24a/)
