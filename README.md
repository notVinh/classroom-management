# Classroom Management with Node.js & Next.js

## 🛠️ Tech Stack

### Front-end

- Next.js + TypeScript
- Shadcn UI
- TaiwindCSS
- Axios
- Zustand

### Back-end

- Node.js + Express
- JWT
- Cors
- Cookie-parser
- Bcrypt
- Crypto
- Firebase-admin
- Jsonwebtoken
- Nodemailer
- Twilio
- Socket.io

## Installation

git clone this repo
cd classroom

cd frontend
npm install

create .env.local file in the frontend folder:

- NEXT_PUBLIC_API_URL=
- JWT_SECRET =

npm run dev

cd backend
npm install

note: go to your firebase and get service_firebase.json push it into config folder of backend

create a .env file in the backend folder:
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=  
TWILIO_PHONE_NUMBER=  
NODE_ENV =
JWT_SECRET =
FRONTEND_URL =
PORT

npm run dev

## 🚀 Features

### Special

Workflow create new student:

- Instructor add new student
- Send email contain link include unique token to student email
- Student click link go to confirm page and set up their account
- Save cookies and necessary user data go to home page

Login with otp(email, phone number)

- User choose email address orphone number to login
- Enter email address or phone number
- Search the database for correct information, if correct, send 6-digit OTP
- If the otp is correct, save cookies and necessary user data and go to home page

Authorization token cookies

- student role does not have access to instructor dashboard and reverse

Note: Because i use Twilio's free accounts so my recipient's phone number is +18777804236 and my
sender's phone number is +12768001904

you can go to https://console.twilio.com/ to test Virtual Phone's Twilio

### Review Image in Screenshot folder

### Instructor Dashboard

1. Add New Students

2. Edit/Delete Students

3. Assign Lessons

4. View Students

5. Real-Time Chat with Students

### Student Dashboard

1. View Assigned Lessons

2. Mark Lessons as Done

3. Edit Personal Profile

4. Real-Time Chat with Instructor
