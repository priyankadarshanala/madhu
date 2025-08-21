# Online Assessment System - Test Guide

## Setup Instructions

1. **Start the application:**
   ```bash
   ng serve
   ```

2. **Clear localStorage (if needed):**
   - Open browser dev tools (F12)
   - Go to Application/Storage tab
   - Clear localStorage

## Test Scenarios

### 1. Applicant Flow

**Step 1: Create Applicant Account**
- Go to `/signup`
- Fill in:
  - Name: "John Applicant"
  - Email: "john@example.com"
  - Role: "Applicant"
  - Password: "password123"
  - Confirm Password: "password123"
- Click "Sign Up"

**Step 2: Login as Applicant**
- Go to `/login`
- Use credentials: john@example.com / password123
- Should redirect to `/welcome`

**Step 3: Take Assessment**
- Click "Start Assessment"
- Answer questions (or let timer run out)
- Should redirect to `/submission-success`
- Should NOT show results

**Step 4: Check History**
- Go to `/history`
- Should see your submission

### 2. Client Flow

**Step 1: Create Client Account**
- Go to `/signup`
- Fill in:
  - Name: "Admin Client"
  - Email: "admin@company.com"
  - Role: "Client"
  - Password: "admin123"
  - Confirm Password: "admin123"
- Click "Sign Up"

**Step 2: Login as Client**
- Go to `/login`
- Use credentials: admin@company.com / admin123
- Should redirect to `/client-dashboard`

**Step 3: View Submissions**
- Dashboard should show applicant submissions
- Each submission should have:
  - Name, Email, Score, Date, Status
  - Dropdown to change status

**Step 4: Update Status**
- Change status of submissions to:
  - Shortlisted
  - Rejected
  - Hold
- Status should persist after refresh

### 3. Navigation Testing

**Before Login:**
- Header should show: Login, Sign Up
- Should NOT show: Home, About, Contact, Logout

**After Login:**
- Header should show: Home, About, Contact, Logout
- Should NOT show: Login, Sign Up

### 4. Data Storage Verification

**Check localStorage:**
- `users`: Array of registered users with roles
- `submissions`: Array of applicant submissions
- `quizHistory`: Array of quiz attempts
- `isLoggedIn`: "true" when logged in
- `currentUser`: Current user object

## Expected Behavior

1. **Role Separation:**
   - Applicants can only access quiz functionality
   - Clients can only access dashboard
   - No cross-role access

2. **Data Persistence:**
   - All data stored in localStorage
   - Submissions persist between sessions
   - Status updates save immediately

3. **UI/UX:**
   - Professional card layouts for login/signup
   - Bootstrap-styled dashboard
   - Responsive design
   - Clear navigation

## Troubleshooting

**If components don't load:**
- Check browser console for errors
- Verify all imports in app.module.ts
- Ensure routing is correct

**If authentication fails:**
- Clear localStorage
- Check AuthService implementation
- Verify user data structure

**If styling issues:**
- Ensure Bootstrap CSS is loaded
- Check component-specific styles
- Verify FontAwesome icons 