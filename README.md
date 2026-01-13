# GigFlow - Freelance Marketplace

A modern, full-stack mini-freelance marketplace built with Next.js 16, where clients can post jobs (gigs) and freelancers can bid on them. The platform features a clean, responsive design with complete authentication, real-time bidding system, and gig management capabilities.

![Next.js](https://img.shields.io/badge/Next.js-16.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-9.1-green)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1-38bdf8)

## 🚀 Features

### For Clients
- **Post Gigs**: Create job postings with title, description, and budget
- **Manage Gigs**: View all posted gigs in a centralized dashboard
- **Review Bids**: Browse all bids received on your gigs
- **Hire Freelancers**: Accept bids and hire freelancers with one click
- **Automatic Bid Rejection**: When hiring a freelancer, all other bids are automatically rejected

### For Freelancers
- **Browse Gigs**: Search and filter available job opportunities
- **Place Bids**: Submit proposals with custom pricing and messages
- **Track Bids**: Monitor bid status (pending, hired, rejected)
- **Real-time Search**: Find relevant gigs using text search

### General Features
- **Secure Authentication**: JWT-based authentication with HTTP-only cookies
- **Password Encryption**: Bcrypt hashing for secure password storage
- **Responsive Design**: Fully responsive UI using Tailwind CSS
- **Protected Routes**: Client-side and server-side route protection
- **Optimistic Updates**: Smooth UX with instant feedback
- **Transaction Safety**: MongoDB transactions for hiring operations

## 🛠️ Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Utility-first CSS framework
- **Lucide React** - Icon library

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **MongoDB** - NoSQL database
- **Mongoose 9** - ODM for MongoDB
- **JWT** - JSON Web Tokens for authentication
- **Bcrypt** - Password hashing

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## 📁 Project Structure

```
next-js-app-development/
├── app/
│   ├── api/                    # API routes
│   │   ├── auth/              # Authentication endpoints
│   │   │   ├── login/         # POST - User login
│   │   │   ├── logout/        # POST - User logout
│   │   │   ├── register/      # POST - User registration
│   │   │   └── me/            # GET - Get current user
│   │   ├── bids/              # Bid management
│   │   │   ├── route.ts       # POST - Create bid
│   │   │   └── [bidId]/
│   │   │       └── hire/      # PATCH - Hire freelancer
│   │   └── gigs/              # Gig management
│   │       ├── route.ts       # GET/POST - List/Create gigs
│   │       └── [id]/
│   │           ├── route.ts   # GET - Get single gig
│   │           └── bids/      # GET - Get gig bids
│   ├── auth/                  # Auth pages
│   │   ├── login/             # Login page
│   │   └── register/          # Registration page
│   ├── dashboard/             # Client dashboard
│   ├── gigs/                  # Gig browsing
│   │   ├── page.tsx           # Gig listing
│   │   └── [id]/              # Gig details & bidding
│   ├── post-gig/              # Create gig page
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Landing page
│   └── globals.css            # Global styles
├── components/                # Reusable components (if needed)
├── lib/
│   ├── auth.ts               # JWT utilities
│   ├── db.ts                 # MongoDB connection
│   └── utils.ts              # Helper functions
├── models/
│   ├── User.ts               # User model
│   ├── Gig.ts                # Gig model
│   └── Bid.ts                # Bid model
├── public/                    # Static assets
├── .env.example              # Environment variables template
├── next.config.mjs           # Next.js configuration
├── tailwind.config.ts        # Tailwind configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies
```

## 🚦 Getting Started

### Prerequisites

- **Node.js** 18+ and npm/yarn
- **MongoDB** database (local or MongoDB Atlas)
- **Git** for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd next-js-app-development
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```
   
   Update the `.env` file with your values:
   ```env
   # MongoDB Connection
   MONGODB_URI=mongodb://localhost:27017/gigflow
   # or for MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/gigflow

   # JWT Secret (use a strong random string in production)
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

   # Node Environment
   NODE_ENV=development
   ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
# Build the application
npm run build

# Start the production server
npm start
```

## 📡 API Documentation

### Authentication

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}

Response: 200 OK
{
  "message": "User created successfully",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword123"
}

Response: 200 OK
Set-Cookie: token=<jwt-token>; HttpOnly
{
  "message": "Login successful",
  "user": { ... }
}
```

#### Get Current User
```http
GET /api/auth/me
Cookie: token=<jwt-token>

Response: 200 OK
{
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Logout
```http
POST /api/auth/logout

Response: 200 OK
Set-Cookie: token=; HttpOnly; Expires=Thu, 01 Jan 1970
{
  "message": "Logged out successfully"
}
```

### Gigs

#### Get All Gigs
```http
GET /api/gigs?search=react

Response: 200 OK
[
  {
    "_id": "...",
    "title": "Build React Component",
    "description": "Need a custom React component...",
    "budget": 500,
    "status": "open",
    "ownerId": {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "createdAt": "2026-01-13T10:00:00.000Z"
  }
]
```

#### Create Gig
```http
POST /api/gigs
Cookie: token=<jwt-token>
Content-Type: application/json

{
  "title": "Build React Component",
  "description": "Need a custom React component for...",
  "budget": 500
}

Response: 201 Created
{
  "_id": "...",
  "title": "Build React Component",
  "description": "Need a custom React component for...",
  "budget": 500,
  "status": "open",
  "ownerId": { ... },
  "createdAt": "..."
}
```

#### Get Single Gig
```http
GET /api/gigs/:id

Response: 200 OK
{
  "_id": "...",
  "title": "Build React Component",
  "description": "...",
  "budget": 500,
  "status": "open",
  "ownerId": { ... },
  "createdAt": "..."
}
```

#### Get My Gigs (Client Dashboard)
```http
GET /api/my-gigs
Cookie: token=<jwt-token>

Response: 200 OK
[
  {
    "_id": "...",
    "title": "Build React Component",
    "description": "...",
    "budget": 500,
    "status": "open",
    "createdAt": "..."
  }
]
```

### Bids

#### Create Bid
```http
POST /api/bids
Cookie: token=<jwt-token>
Content-Type: application/json

{
  "gigId": "...",
  "message": "I can deliver this in 5 days...",
  "price": 450
}

Response: 201 Created
{
  "_id": "...",
  "gigId": "...",
  "freelancerId": { ... },
  "message": "I can deliver this in 5 days...",
  "price": 450,
  "status": "pending",
  "createdAt": "..."
}
```

#### Get Bids for a Gig
```http
GET /api/gigs/:id/bids
Cookie: token=<jwt-token>

Response: 200 OK
[
  {
    "_id": "...",
    "gigId": "...",
    "freelancerId": {
      "_id": "...",
      "name": "Jane Smith",
      "email": "jane@example.com"
    },
    "message": "I can deliver this in 5 days...",
    "price": 450,
    "status": "pending",
    "createdAt": "..."
  }
]
```

#### Hire Freelancer
```http
PATCH /api/bids/:bidId/hire
Cookie: token=<jwt-token>

Response: 200 OK
{
  "_id": "...",
  "status": "hired",
  "freelancerId": { ... },
  "message": "...",
  "price": 450
}

Note: This endpoint also:
- Updates the gig status to "assigned"
- Rejects all other bids for the same gig
- Uses MongoDB transactions for data consistency
```

## 🗄️ Database Schema

### User Collection
```typescript
{
  _id: ObjectId,
  name: string,
  email: string,        // unique, lowercase
  password: string,     // bcrypt hashed
  createdAt: Date
}
```

### Gig Collection
```typescript
{
  _id: ObjectId,
  title: string,
  description: string,
  budget: number,
  ownerId: ObjectId,    // ref: User
  status: "open" | "assigned",
  createdAt: Date
}

// Indexes:
// - Text index on title and description for search
```

### Bid Collection
```typescript
{
  _id: ObjectId,
  gigId: ObjectId,      // ref: Gig
  freelancerId: ObjectId, // ref: User
  message: string,
  price: number,
  status: "pending" | "hired" | "rejected",
  createdAt: Date
}
```

## 🔐 Security Features

- **JWT Authentication**: Secure token-based authentication
- **HTTP-Only Cookies**: Tokens stored in HTTP-only cookies to prevent XSS
- **Password Hashing**: Bcrypt with salt rounds for password security
- **Route Protection**: Both client-side and API-level authentication checks
- **Input Validation**: Server-side validation of all user inputs
- **MongoDB Injection Prevention**: Mongoose query sanitization
- **CORS Protection**: Next.js built-in CORS handling
- **Transaction Safety**: MongoDB transactions for critical operations

## 🎨 User Flow

### Client Journey
1. **Register/Login** → Land on home page
2. **Post a Gig** → Fill form with title, description, budget
3. **Dashboard** → View all posted gigs
4. **Select Gig** → View all bids received
5. **Hire Freelancer** → Click "Hire" button on preferred bid
6. **Gig Assigned** → Gig status changes to "assigned"

### Freelancer Journey
1. **Register/Login** → Land on home page
2. **Browse Gigs** → Search and filter available gigs
3. **View Gig Details** → Read full description and requirements
4. **Place Bid** → Submit proposal with price and message
5. **Track Status** → Monitor bid status on dashboard
6. **Get Hired** → Notification when bid is accepted

## 🧪 Testing the Application

### Manual Testing Steps

1. **Test User Registration**
   - Navigate to `/auth/register`
   - Register a new user (User A - Client)
   - Verify redirect to dashboard

2. **Test Gig Creation**
   - Click "Post New Gig"
   - Fill in gig details
   - Verify gig appears in dashboard

3. **Test Freelancer Bidding**
   - Open incognito/another browser
   - Register a new user (User B - Freelancer)
   - Navigate to "Browse Gigs"
   - Click on a gig
   - Submit a bid

4. **Test Hiring Process**
   - Switch back to User A (Client)
   - Refresh dashboard
   - Click on the gig with bids
   - View the bid from User B
   - Click "Hire" button
   - Verify gig status changes to "assigned"

5. **Test Search Functionality**
   - Create multiple gigs with different keywords
   - Use search bar on gigs page
   - Verify relevant results appear

## 🚧 Known Limitations & Future Enhancements

### Current Limitations
- No email notifications
- No file upload functionality
- No messaging system between users
- No payment integration
- No user profiles with ratings/reviews

### Planned Features
- [ ] Email notifications for bids and hires
- [ ] In-app messaging system
- [ ] File attachments for gigs
- [ ] User profiles with portfolio
- [ ] Rating and review system
- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Advanced search filters
- [ ] Gig categories and tags
- [ ] Admin dashboard
- [ ] User verification system

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
mongosh

# If using MongoDB Atlas, verify:
# 1. Whitelist your IP address
# 2. Database user credentials are correct
# 3. Connection string format is correct
```

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
npm run dev -- -p 3001
```

### JWT Token Issues
- Clear browser cookies
- Generate a new JWT_SECRET in `.env`
- Restart the development server

### Build Errors
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Subrat Gangwar**

- GitHub: [@subratgangwar](https://github.com/subratgangwar)
- Project: ServiceHire/GigFlow

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Vercel for deployment platform
- MongoDB for the database
- Tailwind CSS for the styling system
- The open-source community

## 📞 Support

For support, please open an issue in the GitHub repository or contact the development team.

---

**Built with ❤️ using Next.js 16 and TypeScript**
