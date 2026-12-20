# Vision Hire Solutions

A job portal for India, where job seekers apply for jobs, companies post them, and an admin approves and manages everything.

![The first screen, with the job search](./thumbnail.webp)

**Live site:** https://vision-hire-solutions.vercel.app

Built by [Mukesh Sharma](https://mukesh-sharma.vercel.app/).

| Folder   | What it is                                                 |
| -------- | ---------------------------------------------------------- |
| `client` | The website: Next.js (App Router) and styled-components    |
| `server` | The API: Node.js, Express and MongoDB (Mongoose)           |

## Who can do what

| Role       | Can                                                                                                    |
| ---------- | ------------------------------------------------------------------------------------------------------ |
| Job seeker | Keep a profile and resume, save jobs, apply, follow and withdraw applications                          |
| Company    | Post, edit and close jobs, see applicants and their resumes, set each application's status             |
| Admin      | Approve companies and jobs, block users, see all applications, and answer contact messages              |

A job is public once an admin has approved both the job and its company. Editing a job, or changing a company's name, sends it for approval again.

## Try it out

Requires Node.js 22 or newer. MongoDB is not needed for this.

```bash
cd server && npm install && npm run dev:memory   # API with sample data, port 4000
cd client && npm install && npm run dev          # website, in a second terminal
```

Open [http://localhost:3000](http://localhost:3000). The sample accounts are in `server/src/scripts/demo-data.js`. Everything is lost when the API stops, and the first run downloads a copy of MongoDB.

## Use a real database

1. Copy `server/.env.example` to `server/.env`. Fill in `MONGODB_URI` (from [MongoDB Atlas](https://www.mongodb.com/atlas) or your computer) and `JWT_SECRET`.
2. Fill in the `ADMIN_` settings and run `npm run create-admin` in `server`. Admins can't sign up on the website.
3. Start the API with `npm run dev`.

For development, you can run `npm run seed` instead of step 2. It adds the sample data and a sample admin, and only works on an empty database.

## Put it online

1. **Database:** create a MongoDB Atlas cluster.
2. **API:** in Render, choose New > Blueprint and pick this repository. `render.yaml` has the settings, and Render asks only for `MONGODB_URI`. Then create the admin account by running `npm run create-admin` on your computer, with the same `MONGODB_URI` in `server/.env`.
3. **Website:** deploy `client` to Vercel. Set `API_URL` to the API's address, then redeploy, because it is read when the site is built.

### Start again with sample data

`npm run reset` in `server` deletes every account, company, job, application, resume and message in the database in `MONGODB_URI`. It then adds four made-up companies with 11 published jobs, and the admin account from the `ADMIN_` settings. It only shows what it would delete unless you run `npm run reset -- --yes`. The sample recruiters get random passwords that are never shown, so nobody can log in as them.

## Commands

| In       | Command                | What it does                                   |
| -------- | ---------------------- | ---------------------------------------------- |
| `server` | `npm test`             | Tests the API against a temporary database     |
| `server` | `npm run dev`          | Starts the API and restarts it on changes      |
| `server` | `npm run create-admin` | Creates the admin account from `.env`          |
| `server` | `npm run reset`        | Replaces all data with sample data (see above) |
| `client` | `npm run dev`          | Starts the website for development             |
| `client` | `npm run build`        | Makes the production build                     |
| `client` | `npm run lint`         | Checks the code                                |
