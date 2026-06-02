// ⚠️ MOCK - Backend vachaka real API call chey
export const loginUser = async (email, password) => {
    const users = {
      'employee@demo.com': { id: 1, name: 'Bhargav', role: 'employee', pass: 'demo123', token: 'fake-token-123' },
      'manager@demo.com': { id: 2, name: 'Manager Demo', role: 'manager', pass: 'demo123', token: 'fake-token-456' },
      'hr@demo.com': { id: 3, name: 'HR Demo', role: 'hr', pass: 'demo123', token: 'fake-token-789' }
    }
  
    const foundUser = users[email]
    if (foundUser && password === foundUser.pass) {
      const { pass,...userData } = foundUser
      return userData
    }
    throw new Error('Invalid credentials')
  }