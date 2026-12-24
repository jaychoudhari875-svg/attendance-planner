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
- The 1000-class limit is checked when adding or editing a subject, but not when
  marking a class present or absent

## Code0 usage experience

I used Code0 (CodeZero AI IDE 2.3.8) with a free OpenRouter model.

### 1. Understanding the attendance calculation

- **What I asked:** Explain `attendance.js` line by line for someone who knows
  C++, including why it uses `floor` and `ceil`.
- **How it helped:** It explained each line, and why classes you can miss are
  rounded down while classes you must attend are rounded up. It was vague about
  why we divide by `minimum` and by `100 - minimum`.
- **What I verified:** I worked out 30 of 36 classes at a 75% minimum myself
  and got 4 classes, the same as the app's test.
- **Outcome:** No code changed. I understood how the main calculation works.

### 2. Reviewing the input validation

- **What I asked:** Find invalid inputs that `validate.js` still accepts.
- **How it helped:** It suggested two cases: 0 of 0 classes, and 0 of 10
  classes with a 50% minimum. Both suggestions were wrong.
- **What I verified:** Both inputs were run through the real code. 0 of 0 gives
  "no classes", which is right for a new subject. 0 of 10 gives "danger" and
  says to attend the next 10, which is right because 10 of 20 is 50%.
- **Outcome:** I rejected both suggestions. Checking them led to a real gap
  that Code0 had missed: there was no upper limit on the number of classes.

### 3. Adding a limit on total classes

- **What I asked:** Reject totals above 1000 and add a test for 1000 and 1001.
- **How it helped:** It changed `validate.js` and wrote the test in
  `validate.test.js`.
- **What I verified:** I ran `npm test` and all 8 tests passed. I also tried
  1001 classes in the app and saw "Total classes must be 1000 or less".
- **Outcome:** The change was kept. Very large numbers no longer give a broken
  result.

## Other AI help

I also used Claude to build the first version of this project, review Code0's
answers and help write this README.
