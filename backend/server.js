require('dotenv').config()
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const Application = require('./models/Application')
const User = require('./models/User')
const auth = require('./middleware/auth')

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB')
    createDefaultAdmin()
  })
  .catch(err => console.error('MongoDB connection error:', err))

// Create default admin user
const createDefaultAdmin = async () => {
  try {
    const existingAdmin = await User.findOne({ email: process.env.ADMIN_EMAIL })
    if (!existingAdmin) {
      const admin = new User({
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD,
        fullName: 'System Administrator',
        role: 'admin',
        isApproved: true
      })
      await admin.save()
      console.log('Default admin user created')
    }
  } catch (error) {
    console.error('Error creating default admin:', error)
  }
}

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, fullName, role = 'applicant' } = req.body

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' })
    }

    const user = new User({
      email,
      password,
      fullName,
      role,
      isApproved: role === 'applicant' ? true : false
    })

    await user.save()

    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    )

    res.status(201).json({
      token,
      user: {
        id: user._id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        isApproved: user.isApproved
      }
    })
  } catch (error) {
    console.error('Registration error:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials' })
    }

    const isMatch = await user.comparePassword(password)
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid credentials' })
    }

    // Allow default admin to login even if approval system is in place
    if (user.role === 'admin' && !user.isApproved && user.email !== process.env.ADMIN_EMAIL) {
      return res.status(403).json({ error: 'Admin account pending approval' })
    }

    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    )

    res.json({
      token,
      user: {
        id: user._id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        isApproved: user.isApproved || user.email === process.env.ADMIN_EMAIL
      }
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

app.post('/api/auth/verify', auth, async (req, res) => {
  res.json({
    user: {
      id: req.user._id,
      email: req.user.email,
      fullName: req.user.fullName,
      role: req.user.role,
      isApproved: req.user.isApproved
    }
  })
})

// Application Routes
app.get('/api/applications', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin' || (!req.user.isApproved && req.user.email !== process.env.ADMIN_EMAIL)) {
      return res.status(403).json({ error: 'Access denied' })
    }

    const applications = await Application.find().sort({ createdAt: -1 })
    res.json(applications)
  } catch (error) {
    console.error('Error fetching applications:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

app.get('/api/my-applications', auth, async (req, res) => {
  try {
    if (req.user.role !== 'applicant') {
      return res.status(403).json({ error: 'Access denied' })
    }

    const applications = await Application.find({ 
      email: req.user.email 
    }).sort({ createdAt: -1 })

    res.json(applications)
  } catch (error) {
    console.error('Error fetching user applications:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

app.post('/api/applications', auth, async (req, res) => {
  try {
    if (req.user.role !== 'applicant') {
      return res.status(403).json({ error: 'Only applicants can submit applications' })
    }

    const applicationData = {
      ...req.body,
      user: req.user._id,
      email: req.user.email
    }

    const application = new Application(applicationData)
    await application.save()
    res.status(201).json(application)
  } catch (error) {
    console.error('Error creating application:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

app.delete('/api/applications/:id', auth, async (req, res) => {
  try {
    const { id } = req.params
    await Application.findByIdAndDelete(id)
    res.status(204).send()
  } catch (error) {
    console.error('Error deleting application:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

app.put('/api/applications/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin' || (!req.user.isApproved && req.user.email !== process.env.ADMIN_EMAIL)) {
      return res.status(403).json({ error: 'Access denied' })
    }

    const { status, statusMessage } = req.body
    
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { 
        status, 
        statusMessage,
        updatedAt: new Date()
      },
      { new: true }
    )
    
    if (!application) {
      return res.status(404).json({ error: 'Application not found' })
    }
    
    res.json(application)
  } catch (error) {
    console.error('Error updating application:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

app.get('/api/applications/:id', auth, async (req, res) => {
  try {
    const { id } = req.params
    const application = await Application.findById(id)
    
    if (!application) {
      return res.status(404).json({ error: 'Application not found' })
    }
    
    res.json(application)
  } catch (error) {
    console.error('Error fetching application:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

// Admin Routes - Add admin approval functionality
app.get('/api/admin/pending-admins', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin' || (!req.user.isApproved && req.user.email !== process.env.ADMIN_EMAIL)) {
      return res.status(403).json({ error: 'Access denied' })
    }

    const pendingAdmins = await User.find({ 
      role: 'admin', 
      isApproved: false 
    }).select('-password')

    res.json(pendingAdmins)
  } catch (error) {
    console.error('Error fetching pending admins:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

app.put('/api/admin/approve/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin' || (!req.user.isApproved && req.user.email !== process.env.ADMIN_EMAIL)) {
      return res.status(403).json({ error: 'Access denied' })
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isApproved: true },
      { new: true }
    ).select('-password')

    res.json(user)
  } catch (error) {
    console.error('Error approving admin:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

app.delete('/api/admin/reject/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin' || (!req.user.isApproved && req.user.email !== process.env.ADMIN_EMAIL)) {
      return res.status(403).json({ error: 'Access denied' })
    }

    await User.findByIdAndDelete(req.params.id)
    res.status(204).send()
  } catch (error) {
    console.error('Error rejecting admin request:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
