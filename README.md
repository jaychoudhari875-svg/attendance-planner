# Attendance Planner

Many colleges require a minimum attendance, often 75%. This app tells students
how many classes they can safely miss, or how many they must attend to recover.

## Features

- Add, edit and delete subjects, each with its own minimum percentage
- Mark a class present or absent, with the date saved in a history
- See the current percentage and a safe, warning or danger label
- See how many classes you can miss or must attend

## Technologies

MongoDB (with Mongoose), Express.js, React (with Vite) and Node.js.

## Architecture

```text
React page  ->  Express API  ->  MongoDB
```

| File | Purpose |
|---|---|
| `server/attendance.js` | The attendance calculation |
| `server/validate.js` | Checks user input |
| `server/Subject.js` | The database model |
| `server/server.js` | The API routes and error handling |
| `client/src/api.js` | Sends requests to the backend |
| `client/src/App.jsx` | Main component, stores the data |
| `client/src/SubjectForm.jsx` | Add and edit form |
| `client/src/SubjectCard.jsx` | Shows one subject |

| Request | Purpose |
|---|---|
| `GET /api/subjects` | List subjects |
| `POST /api/subjects` | Add a subject |
| `PUT /api/subjects/:id` | Edit a subject |
| `DELETE /api/subjects/:id` | Delete a subject |
| `POST /api/subjects/:id/attendance` | Mark present or absent |

## The calculation

`a` = attended, `t` = total, `p` = minimum percentage

- Can miss: `floor((100a - p*t) / p)`
- Must attend: `ceil((p*t - 100a) / (100 - p))`

## How to run

You need Node.js 22.12 or newer, and MongoDB running on your computer.

On a Mac with Homebrew, start MongoDB with:

```bash
brew services start mongodb/brew/mongodb-community
```

Terminal 1:

```bash
cd server
npm install
npm start
```

Terminal 2:

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173

To use another database, set the `MONGO_URL` environment variable.

## Screenshots

![Attendance Planner with three subjects](screenshots/desktop.jpg)

On a phone-sized screen:

<img src="screenshots/mobile.jpg" alt="Attendance Planner on a phone" width="300">

## Testing

```bash
cd server
npm test
```

The tests cover the calculation and the input validation.

## Known limitations

- No login, so everyone using the same database sees the same subjects
- A wrong present/absent click is corrected by editing the numbers; the
  history entry stays
- The API routes and React components have no automated tests

## Code0 usage experience

### 1. Understanding the attendance calculation
- **What I asked:** Explain `attendance.js` line by line, including why it uses `floor` and `ceil`.
- **How it helped:** ___
- **What I verified:** ___
- **Outcome:** ___

### 2. Reviewing the input validation
- **What I asked:** Find invalid inputs that `validate.js` might miss.
- **How it helped:** It pointed out ___
- **What I verified:** I tried ___ in the app and saw ___
- **Outcome:** ___

### 3. Adding a calculation test
- **What I asked:** Add a test for 45 of 50 classes at an 80% minimum.
- **How it helped:** ___
- **What I verified:** ___
- **Outcome:** ___

I also used Claude to build the first version of this project.
