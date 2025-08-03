import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Home() {
  const { isAuthenticated, user } = useAuth()

  const getApplyButton = () => {
    if (!isAuthenticated) {
      return (
        <Link
          to="/register-user"
          className="inline-block px-8 py-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-700 transform hover:scale-105 transition-all duration-300 hover:shadow-xl"
        >
          Create Account to Apply
        </Link>
      )
    }

    if (user?.role === 'applicant') {
      return (
        <Link
          to="/register"
          className="inline-block px-8 py-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-700 transform hover:scale-105 transition-all duration-300 hover:shadow-xl"
        >
          Apply Now
        </Link>
      )
    }

    if (user?.role === 'admin') {
      return (
        <Link
          to="/admin"
          className="inline-block px-8 py-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-700 transform hover:scale-105 transition-all duration-300 hover:shadow-xl"
        >
          Admin Dashboard
        </Link>
      )
    }

    return (
      <Link
        to="/register-user"
        className="inline-block px-8 py-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-700 transform hover:scale-105 transition-all duration-300 hover:shadow-xl"
      >
        Get Started
      </Link>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="animate-in fade-in duration-1000">
            <h1 className="text-6xl md:text-8xl font-bold text-gray-900 mb-8 animate-in slide-in-from-bottom duration-1000 delay-300">
              Welcome to <span className="text-indigo-600">InternHub</span>
            </h1>
            <p className="text-2xl md:text-3xl text-gray-600 mb-12 animate-in slide-in-from-bottom duration-1000 delay-500 max-w-4xl mx-auto leading-relaxed">
              Your gateway to amazing internship and volunteer opportunities
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-in slide-in-from-bottom duration-1000 delay-700">
              {getApplyButton()}
              
              {!isAuthenticated && (
                <>
                  <span className="text-gray-400 hidden sm:block text-lg">or</span>
                  <Link
                    to="/login"
                    className="inline-block px-8 py-4 bg-white text-indigo-600 font-semibold rounded-lg border-2 border-indigo-600 hover:bg-indigo-50 transform hover:scale-105 transition-all duration-300 hover:shadow-lg"
                  >
                    Sign In
                  </Link>
                </>
              )}
              
              {user?.role !== 'admin' && (
                <Link
                  to="/admin"
                  className="inline-block px-6 py-3 bg-gray-100 text-gray-600 font-medium rounded-lg hover:bg-gray-200 transition-all duration-300 text-sm"
                >
                  Admin Access
                </Link>
              )}
            </div>

            {!isAuthenticated && (
              <div className="mt-8 text-center">
                <p className="text-lg text-gray-500">
                  New here? <Link to="/register-user" className="text-indigo-600 hover:text-indigo-800 font-medium">Create an account</Link> • 
                  Already registered? <Link to="/login" className="text-indigo-600 hover:text-indigo-800 font-medium">Sign in</Link>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      {!isAuthenticated && (
        <div className="py-24 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 animate-in fade-in duration-1000">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">🚀 Why Create an Account?</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Join thousands of students and professionals who trust InternHub for their career journey
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="p-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="text-4xl mb-4">📊</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Real-time Tracking</h3>
                <ul className="space-y-2">
                  <li className="flex items-center space-x-2">
                    <span className="text-green-500 text-lg">✓</span>
                    <span className="text-gray-700">Track application status instantly</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-green-500 text-lg">✓</span>
                    <span className="text-gray-700">Get real-time notifications</span>
                  </li>
                </ul>
              </div>

              <div className="p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="text-4xl mb-4">💬</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Personalized Feedback</h3>
                <ul className="space-y-2">
                  <li className="flex items-center space-x-2">
                    <span className="text-green-500 text-lg">✓</span>
                    <span className="text-gray-700">Direct admin messages</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-green-500 text-lg">✓</span>
                    <span className="text-gray-700">Improvement suggestions</span>
                  </li>
                </ul>
              </div>

              <div className="p-8 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="text-4xl mb-4">🔒</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Secure & Private</h3>
                <ul className="space-y-2">
                  <li className="flex items-center space-x-2">
                    <span className="text-green-500 text-lg">✓</span>
                    <span className="text-gray-700">Private dashboard access</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-green-500 text-lg">✓</span>
                    <span className="text-gray-700">Complete application history</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Features Section */}
      <div className="py-24 px-4 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Discover Your Perfect Opportunity</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Whether you're looking for hands-on experience or want to give back to the community, we have the perfect match for you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
              <div className="text-indigo-600 text-5xl mb-6 text-center">🎯</div>
              <h3 className="text-2xl font-semibold mb-4 text-center">Find Your Path</h3>
              <p className="text-gray-600 text-center leading-relaxed">Discover internships and volunteer opportunities that match your skills and interests.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
              <div className="text-indigo-600 text-5xl mb-6 text-center">🚀</div>
              <h3 className="text-2xl font-semibold mb-4 text-center">Grow Your Skills</h3>
              <p className="text-gray-600 text-center leading-relaxed">Gain valuable experience and build your professional network.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
              <div className="text-indigo-600 text-5xl mb-6 text-center">🌟</div>
              <h3 className="text-2xl font-semibold mb-4 text-center">Make an Impact</h3>
              <p className="text-gray-600 text-center leading-relaxed">Contribute to meaningful projects and make a difference in your community.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="py-24 px-4 bg-indigo-600">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-16">Join Our Growing Community</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-6xl font-bold text-white mb-4">1000+</div>
              <div className="text-xl text-indigo-200">Applications Processed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-6xl font-bold text-white mb-4">500+</div>
              <div className="text-xl text-indigo-200">Students Placed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-6xl font-bold text-white mb-4">200+</div>
              <div className="text-xl text-indigo-200">Partner Organizations</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-6xl font-bold text-white mb-4">95%</div>
              <div className="text-xl text-indigo-200">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      {!isAuthenticated && (
        <div className="py-24 px-4 bg-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Ready to Start Your Journey?</h2>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Create your account today and take the first step towards your dream career. Join thousands of students who have already found their perfect opportunity.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                to="/register-user"
                className="inline-block px-10 py-5 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-700 transform hover:scale-105 transition-all duration-300 hover:shadow-xl text-lg"
              >
                Create Your Account Now
              </Link>
              <Link
                to="/login"
                className="inline-block px-10 py-5 bg-white text-indigo-600 font-semibold rounded-lg border-2 border-indigo-600 hover:bg-indigo-50 transform hover:scale-105 transition-all duration-300 hover:shadow-lg text-lg"
              >
                Already Have an Account?
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="py-12 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-2xl font-bold text-white mb-4">InternHub</div>
          <p className="text-gray-400 mb-8">Connecting talent with opportunity</p>
          <div className="border-t border-gray-700 pt-8">
            <p className="text-gray-500 text-sm">
              © 2025 RaghavAggarwal. All rights reserved. Built with ❤️ for students and professionals.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home
