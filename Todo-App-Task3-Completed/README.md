# Todo App - WAD Task 3

A small Express, EJS, and MongoDB todo application.

## Features

- Create a todo with a title and description.
- Search todos by title or description.
- Edit an existing todo.
- Delete an existing todo.
- Store todos in MongoDB.

## Run locally

1. Open a terminal in this folder.
2. Install the dependencies:

   ```bash
   npm install
   ```

3. Create a file named `.env` and add your MongoDB connection string:

   ```env
   MONGO_URI=your_mongodb_connection_string
   ```

4. Start the application:

   ```bash
   npm run dev
   ```

5. Open `http://localhost:4000` in your browser.

## Deploy on Vercel

1. Push this folder's contents to your new GitHub repository.
2. Import that repository into Vercel.
3. Keep the Vercel **Root Directory** at the repository root (`./`).
4. Add an environment variable named `MONGO_URI` with your MongoDB connection string.
5. Deploy the project.

Do not upload your real `.env` file or expose your MongoDB password in GitHub. The `.env` file is ignored by Git.
