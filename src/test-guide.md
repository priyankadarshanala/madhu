# Online Assessment System - Test Guide

## 🚀 Setup Instructions

1. **Start the application:**
   ```bash
   ng serve
   ```

2. **Clear localStorage (if needed):**
   - Open browser dev tools (F12)
   - Go to Application/Storage tab
   - Clear localStorage

## 🧪 Test Scenarios

### 1️⃣ Applicant Flow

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
- Should redirect to `/applicant-dashboard`

**Step 3: Check Applicant Dashboard**
- Should show "No Assessment Submitted"
- Should display "Start Assessment" button

**Step 4: Take Assessment**
- Click "Start Assessment"
- **Important:** No visual feedback during quiz (no green/red colors, no score display)
- Answer questions - they will move to next question immediately
- On completion, should show "Assessment Completed" message
- Should redirect back to applicant dashboard after 2 seconds
- Should show "Assessment Submitted (Pending)" status

**Step 5: Check Status Update**
- Login as client and change status
- Login back as applicant
- Should see updated status

### 2️⃣ Client Flow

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
  - Dropdown to change status (Shortlisted, Rejected, Hold)

**Step 4: Update Status**
- Change status of submissions
- Status should persist after refresh

### 3️⃣ Navigation Testing

**Before Login:**
- Header should show: Login, Sign Up
- Should NOT show: Home, About, Contact, Logout

**After Login:**
- Header should show: Home, About, Contact, Logout
- Should NOT show: Login, Sign Up

### 4️⃣ Data Storage Verification

**Check localStorage:**
- `users`: Array of registered users with roles
- `submissions`: Array of applicant submissions with structure:
  ```json
  {
    "email": "user@example.com",
    "name": "User Name",
    "answers": [...],
    "score": 80,
    "date": "1/1/2024, 12:00:00 PM",
    "status": "Pending"
  }
  ```
- `isLoggedIn`: "true" when logged in
- `currentUser`: Current user object

## ✅ Expected Behavior

1. **Role Separation:**
   - Applicants can only access applicant dashboard and quiz
   - Clients can only access client dashboard
   - No cross-role access

2. **Assessment Flow:**
   - **NO visual feedback during quiz** (no green/red colors, no score display)
   - Questions move to next immediately after selection
   - Automatic submission on completion
   - Redirect to applicant dashboard with status

3. **Status Management:**
   - Clients can update applicant status
   - Status changes reflect immediately
   - Applicants see updated status on next login

4. **Data Persistence:**
   - All data stored in localStorage
   - Submissions persist between sessions
   - Status updates save immediately

5. **UI/UX:**
   - Professional card layouts for login/signup
   - Bootstrap-styled dashboards
   - Responsive design
   - Clear navigation

## 🔧 Troubleshooting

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

## 📋 Test Checklist

- [ ] Applicant signup with role selection
- [ ] Client signup with role selection
- [ ] Role-based login redirects
- [ ] Applicant dashboard shows correct status
- [ ] Client dashboard shows all submissions
- [ ] Status updates work correctly
- [ ] Navigation shows correct items
- [ ] **Quiz has NO visual feedback (no green/red colors)**
- [ ] **Quiz moves to next question immediately**
- [ ] **No score display during assessment**
- [ ] Quiz completion redirects properly
- [ ] Data persists in localStorage
- [ ] Professional styling throughout 