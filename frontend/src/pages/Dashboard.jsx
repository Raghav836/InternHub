import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Dashboard() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const { token, user } = useAuth()

  useEffect(() => {
    fetchMyApplications()
  }, [])

  const fetchMyApplications = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/my-applications', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const data = await response.json()
      setApplications(data)
    } catch (error) {
      console.error('Error fetching applications:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'reviewed': return 'bg-blue-100 text-blue-800'
      case 'accepted': return 'bg-green-100 text-green-800'
      case 'rejected': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return '⏳'
      case 'reviewed': return '👀'
      case 'accepted': return '✅'
      case 'rejected': return '❌'
      default: return '📄'
    }
  }

  const getStatusMessage = (application) => {
    switch (application.status) {
      case 'pending':
        return "Your application is under review. We'll update you soon!"
      case 'reviewed':
        return "Your application has been reviewed and is being processed."
      case 'accepted':
        return "Congratulations! Your application has been accepted."
      case 'rejected':
        return "Thank you for your interest. Unfortunately, we cannot proceed with your application at this time."
      default:
        return "Status unknown"
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 animate-in slide-in-from-top duration-1000">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">My Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user?.fullName}! Track your applications here.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-in slide-in-from-bottom duration-1000">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Applications</h3>
            <p className="text-3xl font-bold text-indigo-600">{applications.length}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Pending</h3>
            <p className="text-3xl font-bold text-yellow-600">
              {applications.filter(app => app.status === 'pending').length}
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Accepted</h3>
            <p className="text-3xl font-bold text-green-600">
              {applications.filter(app => app.status === 'accepted').length}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">My Applications</h2>
            <Link
              to="/register"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-300"
            >
              New Application
            </Link>
          </div>

          {applications.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">📄</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No applications yet</h3>
              <p className="text-gray-600 mb-4">Start your journey by submitting your first application!</p>
              <Link
                to="/register"
                className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-300"
              >
                Submit Application
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {applications.map((application, index) => (
                <div
                  key={application._id}
                  className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all duration-300 animate-in fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{application.fullName}</h3>
                      <p className="text-sm text-gray-600">{application.department}</p>
                    </div>
                    <div className="text-right">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                        <span className="mr-1">{getStatusIcon(application.status)}</span>
                        {application.status}
                      </span>
                      <span className={`block mt-1 px-2 py-1 rounded-full text-xs font-medium ${
                        application.type === 'intern' 
                          ? 'bg-blue-100 text-blue-800' 
                          : 'bg-purple-100 text-purple-800'
                      }`}>
                        {application.type === 'intern' ? 'Internship' : 'Volunteer'}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <p><span className="font-medium">Email:</span> {application.email}</p>
                    <p><span className="font-medium">Phone:</span> {application.phone}</p>
                    <p><span className="font-medium">Availability:</span> {application.availability}</p>
                  </div>

                  <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm font-medium text-gray-700 mb-2">Status Update:</p>
                    <p className="text-sm text-gray-600 mb-2">{getStatusMessage(application)}</p>
                    
                    {application.statusMessage && (
                      <div className="mt-3 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                        <p className="text-sm font-medium text-blue-800 mb-1">Message from Admin:</p>
                        <p className="text-sm text-blue-700">{application.statusMessage}</p>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex justify-between items-center text-xs text-gray-500">
                    <span>Applied: {new Date(application.createdAt).toLocaleDateString()}</span>
                    {application.updatedAt !== application.createdAt && (
                      <span>Updated: {new Date(application.updatedAt).toLocaleDateString()}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
