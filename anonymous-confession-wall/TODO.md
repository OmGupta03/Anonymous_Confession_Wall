# TODO List - Fix "User not found" issue

## Steps:
- [x] 1. Understand the problem and create a plan
- [x] 2. Fix server/config/passport.js - Add findOrCreate user in MongoDB
- [x] 3. Fix server/routes/auth.routes.js - Add protect middleware to /me and /logout routes

## Current Status:
- Issue fixed: Passport.js now finds or creates user in MongoDB after Google OAuth
- Root cause: Raw Google profile was passed instead of MongoDB user document
- Additional fix: Added protect middleware to auth routes for proper JWT validation

## Summary of Changes:

### 1. server/config/passport.js
- Modified GoogleStrategy callback to find or create user in MongoDB
- Updated serializeUser to store user.id (MongoDB _id)
- Updated deserializeUser to fetch user from MongoDB by _id

### 2. server/routes/auth.routes.js
- Added protect middleware to /me route
- Added protect middleware to /logout route
- This ensures JWT token validation works properly
