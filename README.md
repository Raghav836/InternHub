# InternHub - Internship & Volunteer Management System

A full-stack web application that connects students with internship and volunteer opportunities, featuring role-based authentication, application tracking, and admin management capabilities.

## 🚀 Features

### For Applicants
- **User Registration & Authentication** - Secure account creation and login
- **Application Submission** - Apply for internships and volunteer positions
- **Real-time Status Tracking** - Monitor application progress in personal dashboard
- **Personalized Feedback** - Receive messages and updates from administrators
- **Application History** - View complete application timeline

### For Administrators
- **Admin Registration with Approval** - Secure admin onboarding process
- **Application Management** - Review, approve, or reject applications
- **Status Updates** - Update application status with custom messages
- **Admin Approval System** - Approve new administrator registrations
- **Comprehensive Dashboard** - Overview of all applications and statistics

### General Features
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Smooth Animations** - Enhanced user experience with Tailwind CSS
- **Role-based Access Control** - Secure routes based on user roles
- **Real-time Updates** - Instant status notifications

## 🛠️ Technology Stack

### Frontend
- **React 19** - Modern UI library with hooks
- **Tailwind CSS 4** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **Vite** - Fast build tool and development server

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Token authentication
- **bcryptjs** - Password hashing

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v18 or higher)
- **MongoDB** (Local installation or MongoDB Atlas)
- **npm** or **yarn** package manager
- **Git** (for cloning the repository)

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd "Internship project"
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
MONGODB_URI=mongodb://localhost:27017/internhub
JWT_SECRET=your_jwt_secret_key_here_make_it_very_long_and_secure
ADMIN_EMAIL=admin@internhub.com
ADMIN_PASSWORD=admin123
PORT=3001
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

### 4. Database Setup
- Ensure MongoDB is running on your system
- The application will automatically create the database and collections
- A default admin account will be created on first startup

## 🏃‍♂️ Running the Application

### Start the Backend Server
```bash
cd backend
npm run dev
```
Server will run on `http://localhost:3001`

### Start the Frontend Development Server
```bash
cd frontend
npm run dev
```
Application will run on `http://localhost:5173`

## 🔐 Default Credentials

### System Administrator
- **Email:** admin@internhub.com
- **Password:** admin123

*Note: Change these credentials in production*

## 📁 Project Structure

```
Internship project/
├── frontend/
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/               # Application pages
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── RegisterUser.jsx
│   │   │   ├── RegisterAdmin.jsx
│   │   │   ├── Registration.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── Admin.jsx
│   │   ├── context/             # React context providers
│   │   │   └── AuthContext.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── models/                  # Database models
│   │   ├── User.js
│   │   └── Application.js
│   ├── middleware/              # Custom middleware
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env
└── README.md
```

## 🌊 Application Flow

### For New Users
1. **Visit Homepage** - Learn about the platform
2. **Create Account** - Register as an applicant
3. **Submit Applications** - Apply for positions
4. **Track Progress** - Monitor status in dashboard
5. **Receive Updates** - Get feedback from admins

### For Administrators
1. **Register Admin Account** - Submit admin registration
2. **Wait for Approval** - Existing admin must approve
3. **Access Admin Panel** - Manage applications
4. **Review Applications** - Approve/reject with feedback
5. **Manage System** - Approve new admins

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/verify` - Token verification

### Applications
- `GET /api/applications` - Get all applications (Admin only)
- `POST /api/applications` - Submit new application (Applicant only)
- `PUT /api/applications/:id` - Update application status (Admin only)
- `DELETE /api/applications/:id` - Delete application (Admin only)
- `GET /api/my-applications` - Get user's applications (Applicant only)

### Admin Management
- `GET /api/admin/pending-admins` - Get pending admin requests
- `PUT /api/admin/approve/:id` - Approve admin request
- `DELETE /api/admin/reject/:id` - Reject admin request

## 🎨 Styling & UI

- **Tailwind CSS** for responsive design
- **Custom animations** for smooth user experience
- **Gradient backgrounds** and modern styling
- **Mobile-first** responsive design approach
- **Consistent color scheme** with indigo/blue primary colors

## 🔒 Security Features

- **JWT Authentication** with secure token storage
- **Password Hashing** using bcryptjs
- **Role-based Access Control** for route protection
- **Input Validation** on both client and server
- **CORS Protection** for API security
- **Environment Variables** for sensitive data

## 🚧 Development

### Adding New Features
1. **Frontend**: Add components in `src/components` or pages in `src/pages`
2. **Backend**: Add routes in `server.js` or create separate route files
3. **Database**: Add new models in `models/` directory

### Available Scripts

#### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

#### Backend
- `npm run dev` - Start with nodemon (auto-restart)
- `npm start` - Start production server

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🐛 Known Issues

- None currently reported

## 🆘 Troubleshooting

### Common Issues

**MongoDB Connection Error**
- Ensure MongoDB is running
- Check the `MONGODB_URI` in `.env` file
- Verify database permissions

**Authentication Issues**
- Check JWT_SECRET configuration
- Clear browser localStorage
- Verify token expiration settings

**Port Conflicts**
- Frontend default: 5173
- Backend default: 3001
- Change ports in configuration if needed

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check existing documentation
- Review the troubleshooting section

## 🔮 Future Enhancements

- Email notifications for status updates
- File upload for resumes
- Advanced search and filtering
- Application analytics dashboard
- Integration with external job boards
- Mobile application development

---

**Built with ❤️ for connecting talent with opportunity**
