# LinkKeeper - Bookmark Manager

A full-stack web application for saving, organizing, and managing bookmarks with tags, descriptions, and search functionality.

## Features

- 🔐 **User Authentication** - Secure registration and login with JWT tokens
- 🔗 **Bookmark Management** - Save, edit, and delete bookmarks
- 🏷️ **Tag System** - Organize bookmarks with custom tags
- 🔍 **Search & Filter** - Search by title, description, or filter by tags
- 📱 **Responsive Design** - Works on desktop and mobile devices
- ⚡ **Real-time Updates** - Instant feedback and updates

## Tech Stack

### Backend
- **Node.js** & **Express** - Server framework
- **MongoDB** with **Mongoose** - Database and ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** - UI framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Lucide React** - Icons
- **Custom CSS** - Styling (Tailwind-inspired utility classes)

## Project Structure

```
LinkKeeper/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Link.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── links.js
│   ├── middleware/
│   │   └── auth.js
│   ├── .env
│   ├── server.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── auth/
    │   │   ├── dashboard/
    │   │   └── layout/
    │   ├── contexts/
    │   ├── services/
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    └── package.json
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB database (local or cloud)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with:
   ```env
   MONGO_URL=your_mongodb_connection_string
   JWT_SECRET=your_super_secret_jwt_key
   PORT=5000
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Links
- `GET /api/links` - Get all user links (with filtering)
- `POST /api/links` - Create a new link
- `GET /api/links/:id` - Get a specific link
- `PATCH /api/links/:id` - Update a link
- `DELETE /api/links/:id` - Delete a link

### Query Parameters for GET /api/links
- `search` - Search in title, description, or URL
- `tag` - Filter by specific tag
- `page` - Page number for pagination
- `limit` - Number of results per page

## Usage

1. **Register/Login** - Create an account or login to existing one
2. **Add Bookmarks** - Click "Add Bookmark" and fill in the URL, title, description, and tags
3. **Search & Filter** - Use the search bar or click on tags to filter bookmarks
4. **Edit/Delete** - Use the edit and delete buttons on each bookmark card
5. **Organize** - Add relevant tags to keep your bookmarks organized

## Development

### Running in Development Mode

Backend:
```bash
cd backend
npm run dev
```

Frontend:
```bash
cd frontend
npm run dev
```

### Building for Production

Frontend:
```bash
cd frontend
npm run build
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Future Enhancements

- [ ] Import bookmarks from browsers
- [ ] Export bookmarks to various formats
- [ ] Link preview and metadata extraction
- [ ] Bookmark folders/categories
- [ ] Public/shared bookmark collections
- [ ] Dark mode support
- [ ] Browser extension
- [ ] Mobile app