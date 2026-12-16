🏢 AI-Powered Company Management System API

A secure, scalable RESTful API built with Node.js, Express, and MongoDB for managing company employees, departments, and projects—enhanced with an AI-powered HR & Operations Assistant using Google Gemini API and protected by Role-Based Access Control (RBAC).

✨ Key Features

• 🤖 AI HR & Operations Assistant: Integrated Google Gemini (gemini-3.5-flash-lite) using a Context Injection (RAG) pattern to query live MongoDB records and answer management questions in Arabic and English.
• 🔐 Authentication & Security: Secure registration and login using JWT (JSON Web Tokens) and password hashing with bcryptjs.
• 🛡️ Role-Based Access Control (RBAC): Three permission levels (admin, manager, employee) protecting sensitive routes, financial data, and AI endpoints.
• 🔒 Data Privacy: Selective field projection (.select()) and controlled .populate() to ensure sensitive information (passwords, salaries) is strictly excluded from unauthorized access and AI prompts.
• ✅ Validation & Error Handling: Request payload validation using express-validator and centralized error handling middleware.
• 🧹 Code Quality: Audited and refactored using SonarQube for IDE to ensure clean, maintainable, and vulnerability-free code.

🛠️ Tech Stack

• Runtime: Node.js
• Framework: Express.js
• Database: MongoDB & Mongoose ODM
• AI Integration: Google GenAI SDK (@google/genai - Gemini API)
• Security: JSON Web Token (JWT), bcryptjs
• Validation: express-validator
• API Testing: VS Code REST Client (requests.http)

📂 Project Structure

Show Code
Download diagram SVG

🚀 Getting Started


1. Clone the repository

bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
Use code with caution.

2. Install dependencies

bash
npm install
Use code with caution.

3. Configure environment variables

Create a .env file in the root directory based on .env.example:
env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
GEMINI_API_KEY=your_google_ai_studio_api_key
Use code with caution.

4. Run the server

bash
npm start
Use code with caution.

🔗 API Endpoints Overview


Auth


Method	Endpoint	Access	Description
POST
	/api/auth/register	Public	Register a new employee
POST
	/api/auth/login	Public	Login & receive JWT token


AI Assistant


Method	Endpoint	Access	Description
POST
	/api/ai/ask	Admin, Manager	Ask natural-language questions about company data

Example Request (POST /api/ai/ask):
json
{
  "question": "مين الموظفين اللي شغالين في المشاريع الحالية، وإيه أكتر قسم فيه موظفين؟"
}
Use code with caution.

Employees


Method	Endpoint	Access	Description
GET
	/api/employees/showEmployees	Authenticated	Get all employees (public info)
GET
	/api/employees/employee/:id	Authenticated	Get employee details by ID
POST
	/api/employees/addEmployee	Admin, Manager	Add a new employee
PUT
	/api/employees/updateEmployee/:id	Admin, Manager	Update employee info
DELETE
	/api/employees/deleteEmployee/:id	Admin	Delete an employee
GET
	/api/employees/highSalaryEmployees	Admin, Manager	Filter employees by salary


Departments & Projects


Method	Endpoint	Access	Description
GET
	/api/departments	Authenticated	View all departments
POST/PUT/DELETE
	/api/departments	Admin	Manage departments
GET
	/api/projects	Authenticated	View all projects & assigned staff
POST/PUT
	/api/projects	Admin, Manager	Create or update projects
DELETE
	/api/projects	Admin	Delete a project