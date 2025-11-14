# Medical App

A web-based medical history management application where users can view their medical history, add latest medical data, and manage family medical relationships.

## Features

- User authentication (register/login)
- View and add personal medical records (allergies, medications, illnesses, surgeries, vaccinations)
- Manage family members and their relations
- Upload and view medical documents
- Responsive web interface

## Tech Stack

- **Frontend**: React.js with React Router
- **Backend**: Node.js with Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **File Upload**: Multer
- **Styling**: Inline CSS (can be enhanced)

## Setup Instructions

### Prerequisites
- Node.js (v14+)
- MongoDB (local or cloud instance like MongoDB Atlas)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/medical-app.git
   cd medical-app
   ```

2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

3. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```

4. Set up environment variables:
   - Create a `.env` file in the `backend` directory:
     ```
     MONGO_URI=mongodb://localhost:27017/medi_talk
     JWT_SECRET=your_jwt_secret_here
     ```
   - Update `MONGO_URI` with your MongoDB connection string.

5. Start MongoDB (if local):
   ```bash
   mongod
   ```

6. Start the backend server:
   ```bash
   cd backend
   node server.js
   ```
   Server runs on http://localhost:5000

7. Start the frontend app:
   ```bash
   cd frontend
   npm start
   ```
   App opens at http://localhost:3000

## API Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/records` - Get user medical records
- `POST /api/records` - Add medical record
- `PUT /api/records/:id` - Update record
- `DELETE /api/records/:id` - Delete record
- `GET /api/family` - Get family members
- `POST /api/family` - Add family member
- `DELETE /api/family/:memberId` - Remove family member
- `POST /api/documents/upload` - Upload document
- `GET /api/documents` - Get user documents
- `DELETE /api/documents/:id` - Delete document

## Usage

1. Register or login to access the dashboard.
2. Use tabs to navigate:
   - **Medical History**: View existing records.
   - **Add Record**: Enter new medical data.
   - **Family**: See linked family members.
   - **Documents**: Upload and view medical files.

## Security Notes

- Passwords are hashed with bcrypt.
- Medical data is stored encrypted (basic level; enhance for production).
- Uploaded documents are stored locally (consider cloud storage like AWS S3 for production).

## Future Enhancements

- Implement family tree diagram using D3.js.
- Add data validation and error handling.
- Deploy to cloud (Heroku, AWS, etc.).
- Add two-factor authentication.

## License

MIT License
