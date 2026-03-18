Skill 11 - React API Integration

This small React app demonstrates fetching data from:
- local JSON file (public/users.json)
- public API (https://jsonplaceholder.typicode.com/users)
- fake API using axios (https://dummyjson.com/posts)

Run locally:

1. Open a terminal and change directory to the project:

   cd "C:\\Users\\Bansi\\OneDrive\\เอกสาร\\SPRING_WORKSPACE\\workspace-spring-tools-for-eclipse-5.1.0.RELEASE\\full-stack-6-main\\skill-11-react-api-integration"

2. Install dependencies:

   npm install

3. Start dev server:

   npm run dev

4. Open the app in your browser at the URL printed by Vite (usually http://localhost:5173)

Notes:
- The local users file is served from `public/users.json` and loaded with fetch().
- The Fake Posts component uses axios and includes a Refresh button and a userId filter.
- To publish to GitHub, initialize a repo, add files, commit, and push:

   git init
   git add .
   git commit -m "Add Skill 11 React API Integration example"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main

