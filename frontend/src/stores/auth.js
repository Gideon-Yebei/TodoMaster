import router from '@/router' // import your router instance
import axios from 'axios'
import { defineStore } from 'pinia'

/**
 * Auth store for handling authentication.
 */
export const useAuthStore = defineStore({
  id: 'auth',
  state: () => ({
    /**
     * Currently logged in user.
     * @type {Object|null}
     */
    user: JSON.parse(localStorage.getItem('user')) || null
  }),
  actions: {
    /**
     * Saves the user to localStorage.
     */
    saveUser() {
      localStorage.setItem('user', JSON.stringify(this.user))
		},

    /**
     * Performs the login process.
     * @param {Object} params - Login parameters.
     * @param {string} params.email - User's email.
     * @param {string} params.password - User's password.
     * @param {boolean} params.rememberMe - Whether to remember the user.
     */
    async login({ email, password, rememberMe }) {
      try {
        console.log('Starting login process...') // TODO: Remove this line
        const response = await axios.post('http://localhost:3000/login', {
          email,
          password
        })

        if (response.status === 200) {
          console.log('Login successful, setting user...') // TODO: Remove this line
					this.user = response.data.user
					this.saveUser()
          const date = new Date()
          if (rememberMe) {
            console.log('Remember me is checked, saving email and token to cookie...') // TODO: Remove this line
            // Save token to cookie for 1 day
            date.setDate(date.getDate() + 1)
            document.cookie = `token_${email}=${response.data.token}; expires=${date.toUTCString()}; path=/`
          } else {
            console.log(
              'Remember me is not checked, saving email and token to cookie for 1 hour...'
            ) // TODO: Remove this line
            // Save token to cookie for 1 hour
            date.setHours(date.getHours() + 1)
            document.cookie = `token_${email}=${response.data.token}; expires=${date.toUTCString()}; path=/`
          }

          // Navigate to /home
          router.push('/home')
        } else {
          console.log('Login failed, server response:', response.data) // TODO: Remove this line
        }
      } catch (error) {
        console.error('Failed to log in:', error)
        // Handle error...
        if (error.response) {
          // The request was made and the server responded with a status code
          // that falls out of the range of 2xx
          console.log(error.response.data)
          console.log(error.response.status)
          console.log(error.response.headers)
        } else if (error.request) {
          // The request was made but no response was received
          console.log(error.request)
        } else {
          // Something happened in setting up the request that triggered an Error
          console.log('Error', error.message)
        }
        console.log(error.config)
      }
    },

    /**
     * Performs the signup process.
     * @param {Object} params - Signup parameters.
     * @param {string} params.firstName - User's first name.
     * @param {string} params.lastName - User's last name.
     * @param {string} params.email - User's email.
     * @param {string} params.password - User's password.
     */
    async signup({ firstName, lastName, email, password }) {
      try {
        console.log('Starting signup process...') // TODO: Remove this line
        const response = await axios.post('http://localhost:3000/signup', {
          firstName,
          lastName,
          email,
          password
        })

        if (response.status === 200) {
          console.log('Signup successful, setting user...') // TODO: Remove this line
					this.user = response.data.user
					this.saveUser()
          console.log('Saving token to cookie...') // TODO: Remove this line
          // Navigate to /home
          router.push('/home')
        } else {
          console.log('Signup failed, server response:', response.data) // TODO: Remove this line
        }
      } catch (error) {
        console.error('Failed to sign up:', error)
        // Handle error...
        if (error.response) {
          // The request was made and the server responded with a status code
          // that falls out of the range of 2xx
          console.log(error.response.data)
          console.log(error.response.status)
          console.log(error.response.headers)
        } else if (error.request) {
          // The request was made but no response was received
          console.log(error.request)
        } else {
          // Something happened in setting up the request that triggered an Error
          console.log('Error', error.message)
        }
        console.log(error.config)
      }
    },

    /**
     * Performs the logout process.
     */
    logout() {
      // Save email before setting user to null
      const email = this.user.email
			this.user = null
			localStorage.removeItem('user')
      // TODO: Remove this verbose logging later
      console.log('Logging out user:', email)
      // Remove token from cookies
      const cookieName = `token_${email}`
      console.log('Deleting cookie:', cookieName)
      document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`
      console.log('Deleted cookie:', cookieName)
      // Check if cookie was deleted
      const allCookies = document.cookie.split('; ')
      const tokenCookie = allCookies.find((cookie) => cookie.startsWith(cookieName))
      if (tokenCookie) {
        console.error('Failed to delete cookie:', tokenCookie)
      } else {
        console.log('Successfully deleted cookie:', cookieName)
      }
      // Redirect to login page
      router.push('/')
    },
    created() {
      console.log('Checking if user is already logged in...') // TODO: Remove this line
      const allCookies = document.cookie.split('; ')
      const email = this.user.email
      const tokenCookie = allCookies.find((cookie) => cookie.startsWith(`token_${email}`))
      if (tokenCookie) {
        console.log('Found token cookie:', tokenCookie) // TODO: Remove this line
        const token = tokenCookie.split('=')[1]
        const payload = JSON.parse(atob(token.split('.')[1]))
        const now = Math.floor(Date.now() / 1000)
        if (payload.exp > now) {
          console.log('Token is still valid, setting user...') // TODO: Remove this line
          this.user = payload.user
        } else {
          console.log('Token has expired, logging out...') // TODO: Remove this line
          this.logout()
        }
      } else {
        console.log('No token cookie found.') // TODO: Remove this line
      }
    },
    checkLoginStatus() {
      console.log('Checking if user is already logged in...') // TODO: Remove this line
      const allCookies = document.cookie.split('; ')
      const email = this.user?.email
      const tokenCookie = allCookies.find((cookie) => cookie.startsWith(`token_${email}`))
      if (tokenCookie) {
        console.log('Found token cookie:', tokenCookie) // TODO: Remove this line
        const token = tokenCookie.split('=')[1]
        const payload = JSON.parse(atob(token.split('.')[1]))
        const now = Math.floor(Date.now() / 1000)
        if (payload.exp > now) {
          console.log('Token is still valid, setting user...') // TODO: Remove this line
          this.user = payload.user
        } else {
          console.log('Token has expired, logging out...') // TODO: Remove this line
          this.logout()
        }
      } else {
        console.log('No token cookie found.') // TODO: Remove this line
      }
    }
  }
})
