# FordFlow – Sprint Reporting & Meeting Automation

**FordFlow** is a web-based application designed to simplify sprint reporting, resource tracking, Excel report generation, and Minutes of Meeting (MoM) automation.

### Tech Stack
- **Frontend:** React.js, Vite, Tailwind CSS
- **Backend:** Java, Spring Boot, Maven
- **HTTP Communication:** Axios / REST APIs
- **Excel Generation:** Apache POI
- **Charts:** Recharts

---

## 1. Project Features

### Dashboard
- View current sprint information.
- Monitor total resources and user stories.
- Track completed stories and sprint completion percentage.
- View sprint activity and recent user stories.

### Sprint Reports
- View sprint user stories.
- Search by Jira ID or story title.
- Filter stories by status.
- Download sprint reports in Excel format.

### Resources
- View available team resources.
- Search employees by name, email, or role.
- Filter resources by role.
- Refresh resource information.

### MoM Generator
- Enter meeting details.
- Add attendees, discussion points, and decisions.
- Add action items with owners, due dates, and statuses.
- Generate professional meeting minutes.
- Copy the generated MoM.
- Download the MoM as a text file.

---

## 2. Project Structure

```text
FordFlow/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/deloitte/ford/
│   │       │       ├── config/
│   │       │       ├── controller/
│   │       │       ├── model/
│   │       │       ├── report/
│   │       │       └── service/
│   │       └── resources/
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── package-lock.json
│
├── Documentation/
│   └── FordFlow_User_Guide.pdf
│
└── README.md
```

---

## 3. System Requirements

Install the following software before running the project:

| Software | Recommended Version | Purpose |
| :--- | :--- | :--- |
| **Java JDK** | 23 | Run the backend |
| **Apache Maven** | 3.9 or later | Build and run Spring Boot |
| **Node.js** | 24 or later | Run the frontend |
| **npm** | Included with Node.js | Install frontend dependencies |
| **Git** | Latest stable | Clone the repository |
| **Visual Studio Code** | Latest stable | Code editor |

**Operating System:** Windows 10/11 recommended.

### Download Links
- **Java JDK:** [https://www.oracle.com/java/technologies/downloads/](https://www.oracle.com/java/technologies/downloads/)
- **Apache Maven:** [https://maven.apache.org/download.cgi](https://maven.apache.org/download.cgi)
- **Node.js:** [https://nodejs.org/en/download](https://nodejs.org/en/download)
- **Git:** [https://git-scm.com/downloads](https://git-scm.com/downloads)
- **Visual Studio Code:** [https://code.visualstudio.com/](https://code.visualstudio.com/)

---

## 4. Verify Software Installation

Open PowerShell or the VS Code terminal and run these commands individually:

**Check Java**
```bash
java -version
```

**Check Maven**
```bash
mvn -version
```

**Check Node.js**
```bash
node -v
```

**Check npm**
```bash
npm -v
```

**Check Git**
```bash
git --version
```

If these commands display installed versions, the required tools are available. If a command is not recognized, check the software installation and Windows `PATH` configuration.

---

## 5. Clone the GitHub Repository

Open PowerShell or the VS Code terminal and navigate to the location where you want to save the project.

Example:
```bash
cd Desktop
```

Clone the repository (replace the placeholder with the actual GitHub repository URL):
```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

Navigate into the project:
```bash
cd FordFlow
```

Open the project in VS Code:
```bash
code .
```

> **Note:** If the repository is private, you must have the required GitHub access.

---

## 6. Install Frontend Dependencies

1. Open a terminal in VS Code.
2. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
3. Install all required dependencies:
   ```bash
   npm install
   ```

This command reads `package.json` and `package-lock.json` and installs the required packages. Wait until the installation completes.

> **Important:** You only need to run `npm install` the first time on a new laptop, or when frontend dependencies change.

---

## 7. Run the Backend Application

1. Open a new terminal in VS Code.
2. Navigate to the `backend` folder from the project root:
   ```bash
   cd backend
   ```
3. Start the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```

Wait until the application starts successfully. The backend runs at: `http://localhost:8080`

### Test the Backend
Open the following URL in your browser:
`http://localhost:8080/api/resources`

If the backend is working, it should return the sample resource information.

### Available Endpoints

| HTTP Method | API Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/resources` | Get resources |
| `GET` | `/api/sprints` | Get all sprints |
| `GET` | `/api/sprints/1` | Get sprint details |
| `GET` | `/api/sprints/1/completed` | Get completed stories |
| `GET` | `/api/reports/sprint/1/excel` | Download Excel report |
| `POST` | `/api/meetings/generate-mom` | Generate MoM |
| `POST` | `/api/meetings/download-mom` | Download MoM |

> Keep the backend terminal running while using the application.

---

## 8. Run the Frontend Application

1. Open another terminal in VS Code.
2. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

Vite will display a local URL, usually: `http://localhost:5173`

Open this URL in Google Chrome or another browser. **FordFlow is now running!**

---

## 9. Running Both Applications

The backend and frontend must run simultaneously.

| Application | Command | Local URL |
| :--- | :--- | :--- |
| **Backend** | `mvn spring-boot:run` | `http://localhost:8080` |
| **Frontend** | `npm run dev` | `http://localhost:5173` |

Use two separate terminals:

**Terminal 1 – Backend**
```bash
cd backend
mvn spring-boot:run
```

**Terminal 2 – Frontend**
```bash
cd frontend
npm run dev
```

> Do not close either terminal while using FordFlow.

---

## 10. How to Use FordFlow

After opening `http://localhost:5173`, you can access:
1. **Dashboard:** View sprint progress and project statistics.
2. **Sprint Reports:** Search stories, filter by status, and download Excel reports.
3. **Resources:** Search and filter available team members.
4. **MoM Generator:** Enter meeting information, generate MoM, copy it, or download it.

For detailed instructions and example values for every form field, refer to:
`Documentation/FordFlow_User_Guide.pdf`

---

## 11. Troubleshooting

### Problem 1: `npm` is not recognized
- **Reason:** Node.js may not be installed correctly or may not be available in `PATH`.
- **Solution:**
  1. Install Node.js.
  2. Restart VS Code or PowerShell.
  3. Run:
     ```bash
     node -v
     npm -v
     ```

### Problem 2: `mvn` is not recognized
- **Reason:** Maven is not installed or its `bin` folder is not configured in `PATH`.
- **Solution:**
  1. Install Apache Maven.
  2. Configure the Maven `bin` directory in Windows `PATH`.
  3. Restart the terminal.
  4. Run:
     ```bash
     mvn -version
     ```

### Problem 3: Backend is not starting
- Check Java and Maven installations:
  ```bash
  java -version
  mvn -version
  ```
- Also check whether port `8080` is already being used by another application.

### Problem 4: Frontend is not opening
- Run:
  ```bash
  npm install
  npm run dev
  ```
- Check the URL displayed in the terminal.

### Problem 5: Dashboard displays an error
1. Make sure the backend is running.
2. Open `http://localhost:8080/api/resources`.
3. If the API responds, refresh the frontend browser page.
4. If the problem continues, check the terminal error messages.

### Problem 6: Excel report is not downloading
- Test the API directly: `http://localhost:8080/api/reports/sprint/1/excel`
- Make sure the backend is running.

---

## 12. Stopping the Application

To stop FordFlow:
1. Open the terminal running the frontend and press `Ctrl + C`.
2. Open the terminal running the backend and press `Ctrl + C`.

Both applications will stop.

---

## 13. Current Project Status and Limitations

The current version is a functional prototype using predefined sample data.

| Feature | Current Status |
| :--- | :--- |
| React frontend | Implemented |
| Spring Boot backend | Implemented |
| Dashboard | Working |
| Sprint Reports | Working |
| Excel export | Working |
| Resource search and filters | Working |
| MoM generation | Working |
| MoM copy and download | Working |
| MySQL database | Not integrated |
| Jira API integration | Not integrated |
| Automatic email sending | Not implemented |
| Authentication | Not implemented |
| Production deployment | Not completed |

### Important Notes
- Sprint and resource information currently comes from predefined backend data.
- The application does not fetch live Jira information.
- Data is not persisted in a database.
- Generated MoM content is not saved as meeting history.
- The MoM module does not send emails automatically.
- Use synthetic demonstration data unless access to real project data and the relevant environment has been approved.

---

## 14. Future Enhancements

Planned improvements may include:
- MySQL database integration.
- Dynamic resource management.
- Sprint and user story management.
- Persistent MoM records and meeting history.
- Approved Jira REST API integration.
- Authentication and role-based access.
- Deployment to an approved server environment.

---

## 15. Author and Project Information

- **Project Name:** FordFlow
- **Project Type:** Sprint Reporting and Meeting Automation
- **Frontend:** React.js
- **Backend:** Java Spring Boot
- **Build Tool:** Maven
- **Development Environment:** Visual Studio Code

---

*Thank you for using FordFlow!*