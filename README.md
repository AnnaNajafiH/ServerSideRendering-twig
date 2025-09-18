# UserHub - User Management Application

UserHub is a user management application built with Express.js, MongoDB, and Twig templating engine. It provides a clean, intuitive interface for managing user data with full CRUD (Create, Read, Update, Delete) functionality.

![UserHub Screenshot](public/images/pic1.png)

## Features

- **User Dashboard**: Overview of all users with search functionality
- **User Management**: Create, view, edit, and delete user profiles
- **Responsive Design**: Modern sidebar navigation with clean user interface
- **MongoDB Integration**: Persistent data storage with Mongoose ODM
- **MVC Architecture**: Well-organized codebase following Model-View-Controller pattern
- **Error Handling**: Comprehensive error management with friendly user notifications

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Frontend**: Twig templating engine, CSS3
- **Middleware**: Morgan, Cookie-Parser, Method-Override
- **Development**: Nodemon for hot reloading

## Installation

1. Clone the repository:

   ```
   git clone https://github.com/AnnaNajafiH/ServerSideRendering-twig.git
   cd ServerSideRendering-twig
   ```

2. Install dependencies:

   ```
   npm install
   ```

3. Create a `.env` file in the root directory with the following variables:

   ```
   MONGO_URI=your_mongodb_connection_string
   PORT=3000 (or your preferred port)
   ```

4. Start the development server:

   ```
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:3000`

## Project Structure

```
├── app.js                  # Application entry point
├── bin/                    # Server configuration
│   └── www                 # Server startup script
├── config/                 # Configuration files
│   └── db.js               # Database connection setup
├── controllers/            # Route controllers
│   └── userControllers.js  # User-related controllers
├── database/               # Database models
│   └── user.js             # User model definition
├── middleware/             # Custom middleware
│   ├── authorization.js    # Authentication middleware
│   └── logger.js           # Request logging middleware
├── public/                 # Static assets
│   ├── images/             # User and application images
│   ├── javascripts/        # Client-side JavaScript
│   └── stylesheets/        # CSS styles
├── routes/                 # Application routes
│   ├── index.js            # Home page routes
│   └── users.js            # User management routes
├── services/               # Business logic
│   └── userServices.js     # User-related services
└── views/                  # Twig templates
    ├── layout.twig         # Main layout template
    ├── index.twig          # Home page template
    └── users/              # User-related templates
        ├── createUser.twig # User creation form
        ├── detailedUser.twig # Single user view
        ├── editUser.twig   # User edit form
        └── usersPage.twig  # User listing page
```

## API Routes

| Method | URL             | Description             |
| ------ | --------------- | ----------------------- |
| GET    | /               | Home page               |
| GET    | /users          | List all users          |
| GET    | /users/new      | Show user creation form |
| POST   | /users          | Create a new user       |
| GET    | /users/:id      | View a specific user    |
| GET    | /users/:id/edit | Show user edit form     |
| PUT    | /users/:id      | Update a specific user  |
| DELETE | /users/:id      | Delete a specific user  |

## Development

This project follows MVC (Model-View-Controller) architecture:

- **Models**: Defined in the `database` directory using Mongoose schemas
- **Views**: Implemented with Twig templates in the `views` directory
- **Controllers**: Handle request/response logic in the `controllers` directory
- **Services**: Contain business logic in the `services` directory

## 👤 Author

- Nahid (Anna)
