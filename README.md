# InternTrack

Your career, organized.

## Project Overview

InternTrack is a web-based internship application management
system designed to help students organize their applications,
monitor their progress and manage career opportunities in
one convenient location.

The application provides a clean, responsive pink and white
interface with an interactive dashboard that automatically
displays application statistics based on stored records.

## Features

- Add new internship applications.
- View all saved internship applications.
- Edit existing application details.
- Delete applications with confirmation.
- Track application statuses.
- Automatically calculate application statistics.
- Display colour-coded application statuses.
- Responsive Bootstrap interface.
- Shared navigation bar and footer.
- Required-field form validation.
- Persistent MongoDB database storage.
- Environment variable protection.

## Application Screenshots

### Homepage

The homepage introduces InternTrack and provides easy access
to the application dashboard and application form.

![InternTrack Homepage](screenshots/homepage.jpeg)

### Applications Dashboard

The dashboard displays saved internship applications,
application statuses and automatically calculated statistics.

![Applications Dashboard](screenshots/dashboard.jpeg)

### Add Application

The Add Application form allows users to enter and save
new internship application details.

![Add Application Form](screenshots/add-application.jpeg)

### Edit Application

The Edit Application form displays existing application
details and allows users to update their records.

![Edit Application Form](screenshots/edit-application.jpeg)

## Technologies Used

| Technology | Purpose |
|------------|---------|
| Node.js | Server-side JavaScript runtime |
| Express.js | Web application framework |
| MongoDB Atlas | Cloud database storage |
| Mongoose | MongoDB database modelling |
| EJS | Dynamic HTML templates |
| Bootstrap 4.6 | Responsive interface design |
| HTML5 | Web page structure |
| CSS3 | Custom styling and pink colour theme |
| JavaScript | Application logic |
| dotenv | Environment variable management |
| Git and GitHub | Version control and repository hosting |

## Application Statuses

InternTrack supports four application statuses:

- Applied
- Interview
- Accepted
- Rejected

The dashboard automatically calculates the number of
applications in each category.

## CRUD Functionality

| Operation | Description |
|-----------|-------------|
| Create | Add a new internship application |
| Read | Display saved internship applications |
| Update | Modify existing application details |
| Delete | Remove an application after confirmation |

## Project Structure

```text
InternTrack/
├── bin/
│   └── www
├── config/
│   └── database.js
├── models/
│   └── Application.js
├── public/
│   └── stylesheets/
│       └── style.css
├── routes/
│   ├── applications.js
│   ├── index.js
│   └── users.js
├── screenshots/
│   ├── homepage.jpeg
│   ├── dashboard.jpeg
│   ├── add-application.jpeg
│   └── edit-application.jpeg
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── add.ejs
│   ├── applications.ejs
│   ├── edit.ejs
│   ├── error.ejs
│   └── index.ejs
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/gbemi00/InternTrack.git
```

### Step 2: Navigate to the project directory

```bash
cd InternTrack
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Configure environment variables

Create a `.env` file in the root directory and add your
own MongoDB connection string.

```env
MONGODB_URI=your_mongodb_connection_string
PORT=3002
```

Replace the placeholder with your actual MongoDB Atlas
connection string.

Never share or commit your database credentials.

### Step 5: Start the application

```bash
npm start
```

### Step 6: Open the application

Visit the following address in your browser:

http://localhost:3002

## Application Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | / | Display homepage |
| GET | /applications | View all applications |
| GET | /applications/add | Display add form |
| POST | /applications/add | Create application |
| GET | /applications/edit/:id | Display edit form |
| POST | /applications/edit/:id | Update application |
| POST | /applications/delete/:id | Delete application |

## Database Model

Each internship application contains the following fields:

| Field | Data Type | Required |
|-------|-----------|----------|
| Company | String | Yes |
| Position | String | Yes |
| Location | String | No |
| Date Applied | Date | Yes |
| Status | String | Default: Applied |
| Notes | String | No |

MongoDB also stores a unique identifier and automatic
creation and update timestamps for each record.

## Security and Data Protection

- Database credentials are stored in environment variables.
- The `.env` file is excluded from Git using `.gitignore`.
- The `node_modules` directory is excluded from version control.
- Required fields are validated before records are saved.
- Application updates use Mongoose validation.
- Users must confirm before deleting an application.

The current version is an academic demonstration application.
It does not include user authentication or individual
account-based access control. Demonstration data should
be used when making the application publicly accessible.

## Application Testing

The following functionality was manually tested during
development:

- Homepage and navigation links.
- Creating internship applications.
- Retrieving saved database records.
- Updating existing application details.
- Deleting applications.
- Delete confirmation and cancellation.
- Automatic dashboard statistics.
- Shared navigation and footer.
- Application form functionality.

## Future Improvements

Potential improvements include:

- User registration and authentication.
- Individual user dashboards.
- Application search and filtering.
- Interview reminders.
- Application deadline notifications.
- Exporting application records to CSV.
- Additional mobile interface improvements.

## Project Purpose

InternTrack was developed as an academic web development
project to demonstrate practical knowledge of full-stack
application development, database integration, CRUD
operations, responsive web design and version control.

The project addresses a common challenge faced by students:
keeping track of multiple internship applications throughout
their career search.

## Author

**Gbemisola Olaseha**

Ontario Tech University

Bachelor of Information Technology - Technology Management

## References

- Node.js: https://nodejs.org/
- Express.js: https://expressjs.com/
- MongoDB: https://www.mongodb.com/docs/
- Mongoose: https://mongoosejs.com/docs/
- Bootstrap: https://getbootstrap.com/docs/4.6/
- EJS: https://ejs.co/
- Git: https://git-scm.com/
- GitHub: https://github.com/
