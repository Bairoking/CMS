Content Management System (CMS) with Role-Based Access
Control
This project is a full-stack CMS built using Angular for the frontend and Node.js with Express for the
backend. It demonstrates authentication, authorization, role management, and article publishing
workflows.

Technology Stack
Frontend: Angular (Standalone Components, Route Guards)
Backend: Node.js, Express
Database: MongoDB
Authentication: JWT (Access & Refresh Tokens)
Authorization: Role-Based Access Control (RBAC)
Installation & Setup

Backend Setup:
1. Clone the repository
2. Navigate to backend folder and run npm install
3. Configure .env file with database and JWT secrets
4. Run npm run dev
Frontend Setup:
1. Navigate to cms-frontend folder
2. Run npm install
3. Start application with ng serve
Authentication & Authorization
Authentication is handled using JWT tokens. Users log in and receive access and refresh tokens.
Authorization is enforced using role-based logic via backend middleware and Angular route guards.
This project uses custom role and admin middleware instead of the checkPermission middleware.
API Endpoints Overview

Authentication:
POST /api/auth/register
POST /api/auth/login
POST /api/auth/refresh
POST /api/auth/logout

Articles:
GET /api/articles
POST /api/articles
PUT /api/articles/:id
DELETE /api/articles/:id
PUT /api/articles/publish/:id
PUT /api/articles/unpublish/:id
Users & Roles:
GET /api/users/all-users
POST /api/roles
PUT /api/roles/:roleId

Pre-Created Test Users
The backend runs on: http://localhost:5000
while the frontend on: http://localhost:4200
SuperAdmin: bk@test.com/ 00000
Manager: user2@example.com/ 54321
Contributor: user3@example.com / 67890
Viewer: user4@example.com / 09876

Application Features
Role-based UI rendering
Article creation, editing, publishing, and deletion
User management and role assignment
Access matrix for permission control
Secure API routes
Conclusion
This CMS project demonstrates a secure and scalable role-based system. It fulfills all
documentation and submission requirements and showcases best practices in full-stack web
application development
