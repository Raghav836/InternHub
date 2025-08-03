import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

function Admin() {
  const [applications, setApplications] = useState([])
  const [pendingAdmins, setPendingAdmins] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTab, setActiveTab] = useState('applications')
  const { token } = useAuth()

  useEffect(() => {
    fetchApplications()
    fetchPendingAdmins()
  }, [])

  const fetchApplications = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/applications', {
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

  const fetchPendingAdmins = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/admin/pending-admins', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const data = await response.json()
      setPendingAdmins(data)
    } catch (error) {
      console.error('Error fetching pending admins:', error)
    }
  }

  const deleteApplication = async (id) => {
    try {
      await fetch(`http://localhost:3001/api/applications/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      setApplications(applications.filter(app => app._id !== id))
    } catch (error) {
      console.error('Error deleting application:', error)
    }
  }

  const updateApplicationStatus = async (id, status) => {
    try {
      const response = await fetch(`http://localhost:3001/api/applications/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      })
      
      if (response.ok) {
        setApplications(applications.map(app => 
          app._id === id ? { ...app, status } : app
        ))
      }
    } catch (error) {
      console.error('Error updating application status:', error)
    }
  }

  const approveAdmin = async (id) => {
    try {
      await fetch(`http://localhost:3001/api/admin/approve/${id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      setPendingAdmins(pendingAdmins.filter(admin => admin._id !== id))
    } catch (error) {
      console.error('Error approving admin:', error)
    }
  }

  const deleteAdminRequest = async (id) => {
    try {
      await fetch(`http://localhost:3001/api/admin/reject/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      setPendingAdmins(pendingAdmins.filter(admin => admin._id !== id))
    } catch (error) {
      console.error('Error rejecting admin request:', error)
    }
  }

  const filteredApplications = applications.filter(app => {
    const matchesFilter = filter === 'all' || app.type === filter
    const matchesSearch = app.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.department.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'reviewed': return 'bg-blue-100 text-blue-800'
      case 'accepted': return 'bg-green-100 text-green-800'
      case 'rejected': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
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
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 animate-in slide-in-from-top duration-1000">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Admin Dashboard</h1>
          <p className="text-gray-600">Manage internship and volunteer applications</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('applications')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'applications'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Applications ({applications.length})
              </button>
              <button
                onClick={() => setActiveTab('pending-admins')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'pending-admins'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                } relative`}
              >
                Pending Admins
                {pendingAdmins.length > 0 && (
                  <span className="ml-2 bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full">
                    {pendingAdmins.length}
                  </span>
                )}
              </button>
            </nav>
          </div>

          {activeTab === 'applications' && (
            <div className="p-6">
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Search by name, email, or department..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300"
                  />
                </div>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300"
                >
                  <option value="all">All Applications</option>
                  <option value="intern">Internships</option>
                  <option value="volunteer">Volunteers</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-blue-900">Total Applications</h3>
                  <p className="text-2xl font-bold text-blue-600">{applications.length}</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-green-900">Internships</h3>
                  <p className="text-2xl font-bold text-green-600">
                    {applications.filter(app => app.type === 'intern').length}
                  </p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-purple-900">Volunteers</h3>
                  <p className="text-2xl font-bold text-purple-600">
                    {applications.filter(app => app.type === 'volunteer').length}
                  </p>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-yellow-900">Pending</h3>
                  <p className="text-2xl font-bold text-yellow-600">
                    {applications.filter(app => app.status === 'pending').length}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredApplications.map((application, index) => (
                  <div
                    key={application._id}
                    className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transform hover:scale-105 transition-all duration-300 animate-in fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">{application.fullName}</h3>
                        <div className="flex gap-2 mt-1">
                          <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                            application.type === 'intern' 
                              ? 'bg-blue-100 text-blue-800' 
                              : 'bg-purple-100 text-purple-800'
                          }`}>
                            {application.type === 'intern' ? 'Internship' : 'Volunteer'}
                          </span>
                          <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                            {application.status}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => deleteApplication(application._id)}
                        className="text-red-500 hover:text-red-700 transition-colors duration-300"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>

                    <div className="space-y-2 text-sm text-gray-600">
                      <p><span className="font-medium">Email:</span> {application.email}</p>
                      <p><span className="font-medium">Phone:</span> {application.phone}</p>
                      <p><span className="font-medium">Department:</span> {application.department}</p>
                      <p><span className="font-medium">Availability:</span> {application.availability}</p>
                    </div>

                    <div className="mt-4">
                      <p className="text-sm font-medium text-gray-700 mb-1">Skills:</p>
                      <p className="text-sm text-gray-600 line-clamp-2">{application.skills}</p>
                    </div>

                    <div className="mt-4">
                      <p className="text-sm font-medium text-gray-700 mb-1">Motivation:</p>
                      <p className="text-sm text-gray-600 line-clamp-3">{application.motivation}</p>
                    </div>

                    {application.resumeUrl && (
                      <div className="mt-4">
                        <a
                          href={application.resumeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-sm text-indigo-600 hover:text-indigo-800 transition-colors duration-300"
                        >
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          View Resume
                        </a>
                      </div>
                    )}

                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Update Status:</label>
                      <select
                        value={application.status}
                        onChange={(e) => updateApplicationStatus(application._id, e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300"
                      >
                        <option value="pending">Pending</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="accepted">Accepted</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </div>

                    <div className="mt-4 text-xs text-gray-500">
                      Applied: {new Date(application.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>

              {filteredApplications.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-gray-400 text-6xl mb-4">📄</div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No applications found</h3>
                  <p className="text-gray-600">No applications match your current filters.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'pending-admins' && (
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Pending Admin Approvals</h3>
              
              {pendingAdmins.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-gray-400 text-6xl mb-4">✅</div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No pending approvals</h3>
                  <p className="text-gray-600">All admin registrations have been processed.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {pendingAdmins.map((admin, index) => (
                    <div 
                      key={admin._id} 
                      className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 hover:shadow-lg transition-all duration-300 animate-in fade-in"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-lg font-semibold text-gray-900">{admin.fullName}</h4>
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">Pending</span>
                      </div>
                      
                      <div className="space-y-2 mb-6">
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">Email:</span> {admin.email}
                        </p>
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">Registered:</span> {new Date(admin.createdAt).toLocaleDateString()}
                        </p>
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">Role:</span> Administrator
                        </p>
                      </div>
                      
                      <div className="flex space-x-3">
                        <button
                          onClick={() => approveAdmin(admin._id)}
                          className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-300 font-medium text-sm"
                        >
                          ✓ Approve
                        </button>
                        <button
                          onClick={() => deleteAdminRequest(admin._id)}
                          className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-300 font-medium text-sm"
                        >
                          ✗ Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Admin
