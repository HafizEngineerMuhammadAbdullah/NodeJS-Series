Here is a complete, production-ready Node.js Express flight search API that integrates seamlessly into your PracticeNodeJs1 project. It provides filtering endpoints so users can search flights by source, destination, and dates.

📁 1. The Mock Data (flightsData.js)

Create a file named flightsData.js in your PracticeNodeJs1 directory to serve as your local mock flight database.
javascript
const flights = [
  {
    id: "FL-001",
    flightNumber: "PK787",
    airline: "Pakistan International Airlines",
    aircraft: "Boeing 777-300ER",
    price: 145000,
    currency: "PKR",
    departure: {
      airportCode: "KHI",
      airportName: "Jinnah International Airport",
      city: "Karachi",
      country: "Pakistan",
      scheduledTime: "2026-11-10T13:00:00Z"
    },
    arrival: {
      airportCode: "LHR",
      airportName: "London Heathrow Airport",
      city: "London",
      country: "United Kingdom",
      scheduledTime: "2026-11-10T17:45:00Z"
    },
    durationMinutes: 465
  },
  {
    id: "FL-002",
    flightNumber: "EK601",
    airline: "Emirates",
    aircraft: "Boeing 777-300ER",
    price: 85000,
    currency: "PKR",
    departure: {
      airportCode: "KHI",
      airportName: "Jinnah International Airport",
      city: "Karachi",
      country: "Pakistan",
      scheduledTime: "2026-11-10T09:30:00Z"
    },
    arrival: {
      airportCode: "DXB",
      airportName: "Dubai International Airport",
      city: "Dubai",
      country: "UAE",
      scheduledTime: "2026-11-10T11:45:00Z"
    },
    durationMinutes: 135
  },
  {
    id: "FL-003",
    flightNumber: "QR611",
    airline: "Qatar Airways",
    aircraft: "Airbus A350-900",
    price: 92000,
    currency: "PKR",
    departure: {
      airportCode: "ISB",
      airportName: "Islamabad International Airport",
      city: "Islamabad",
      country: "Pakistan",
      scheduledTime: "2026-11-11T04:15:00Z"
    },
    arrival: {
      airportCode: "DOH",
      airportName: "Hamad International Airport",
      city: "Doha",
      country: "Qatar",
      scheduledTime: "2026-11-11T06:00:00Z"
    },
    durationMinutes: 225
  }
];

module.exports = flights;
Use code with caution.

🌐 2. The Flight Server App (app.js)

Replace your app.js code with this minimal Express framework build. It captures URL query parameters (?from=...&to=...&date=...) to filter the mock data seamlessly.
javascript
const express = require('express');
const flightsData = require('./flightsData');

const app = express();
const PORT = 3000;

// Middleware to parse incoming JSON payloads
app.use(express.json());

// Base Route
app.get('/', (req, res) => {
  res.send('Welcome to the Flight Search API Engine!');
});

// Search Route: Matches queries like /api/flights/search?from=KHI&to=LHR&date=2026-11-10
app.get('/api/flights/search', (req, res) => {
  const { from, to, date } = req.query;

  // If no filters are provided, deliver the full database layout
  if (!from && !to && !date) {
    return res.json({ totalResults: flightsData.length, flights: flightsData });
  }

  // Multi-tier structural filtering
  const filteredFlights = flightsData.filter(flight => {
    const matchesFrom = from ? flight.departure.airportCode.toUpperCase() === from.toUpperCase() : true;
    const matchesTo = to ? flight.arrival.airportCode.toUpperCase() === to.toUpperCase() : true;
    
    // Strip timestamps to match pure ISO base calendar dates (YYYY-MM-DD)
    const matchesDate = date ? flight.departure.scheduledTime.startsWith(date) : true;

    return matchesFrom && matchesTo && matchesDate;
  });

  res.json({
    totalResults: filteredFlights.length,
    searchCriteria: { from, to, date },
    flights: filteredFlights
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Flight Engine online at http://localhost:${PORT}`);
});
Use code with caution.

⚡ 3. Bootstrapping and Execution Steps

Run these explicit steps inside your command window to configure Express and launch nodemon:
1. Install Express inside your workspace structure:bash
npm install express
Use code with caution.
2. Ignite the watcher engine using your operational tool layer:bash
npx nodemon app.js
Use code with caution.

🔍 How to Test Your API Engines

While your server is running, open your browser or a testing program (like Postman) and target these distinct testing routes:
• Get all flights: http://localhost:3000/api/flights/search
• Filter Karachi to London routes: http://localhost:3000/api/flights/search?from=KHI&to=LHR
• Filter specific date schedules: http://localhost:3000/api/flights/search?date=2026-11-10
Would you like to build a frontend HTML/JavaScript search form to connect to this API, or should we implement error validation handling to reject the request if query values are missing?
javascript
const flights = [
  {
    flightNumber: "PK787",
    airline: "Pakistan International Airlines",
    aircraft: "Boeing 777-300ER",
    status: "Scheduled",
    departure: {
      airport: "Jinnah International Airport (KHI)",
      city: "Karachi",
      country: "Pakistan",
      terminal: "M",
      gate: "22",
      scheduledTime: "2026-11-06T13:00:00Z",
      estimatedTime: "2026-11-06T13:00:00Z"
    },
    arrival: {
      airport: "London Heathrow Airport (LHR)",
      city: "London",
      country: "United Kingdom",
      terminal: "2",
      gate: "B36",
      scheduledTime: "2026-11-06T17:45:00Z",
      estimatedTime: "2026-11-06T18:00:00Z"
    },
    durationMinutes: 465,
    passengerCapacity: 393,
    baggageAllowance: {
      checkedKg: 30,
      cabinKg: 7
    }
  }
];
Use code with caution.
Are you planning to build a flight search API, map this data to a frontend UI component, or calculate things like flight durations or time zone differences with it?


You are encountering a common PowerShell behavior where using mkdir without arguments prompts for a Path[0]:. You fixed this by switching to cmd, but then ran into issues getting nodemon to run or watch your files.
Here is how to properly run your app with nodemon right now:

🚀 The Quickest Fix

Since you already have npx available, use this command to run your app immediately without worrying about global installation paths:
bash
npx nodemon app.js
Use code with caution.

🛠️ Why nodemon app.js failed after global installation

When you run npm i nodemon -g, Windows installs it to a global npm folder. If your system's environment variables (PATH) aren't configured for it, Command Prompt won't recognize the standalone nodemon command.
To fix the standalone nodemon command permanently:
1. Open the Windows Start Menu, search for Environment Variables, and select Edit the system environment variables.
2. Click the Environment Variables... button at the bottom.
3. Under User variables, select Path and click Edit.
4. Click New and paste your global npm path (typically C:\Users\A1\AppData\Roaming\npm).
5. Click OK on all windows, restart your terminal, and run nodemon app.js.

💡 Alternative: Project-Level Installation (Recommended)

Instead of global installations, web developers usually save dependencies directly inside the project directory.
1. Initialize your project (if you haven't already):bash
npm init -y
Use code with caution.
2. Install nodemon as a local development dependency:bash
npm i nodemon --save-dev
Use code with caution.
3. Open your package.json file and add a start script under the "scripts" section:json
"scripts": {
  "dev": "nodemon app.js"
}
Use code with caution.
4. Now you can easily start your app anytime using:bash
npm run dev
Use code with caution.
Did npx nodemon app.js successfully start your application, or did you run into a script execution error or a missing file error?


'DrProfAbdullahKhalidIqbal',
'I will be a professor with a strong mind on changing the future of Student ,transition them to from earth to Moon!'


Read 
Completed with input: {
  "path": "C:\\Users\\A1\\Desktop\\Web Development and Designing\\NodeJS\\PracticeNodeJs1\\process.js"
}

The action check is likely the problem: your code only creates a file when the **first argument is exactly `action`**:

```js
if (action === 'action')
```

So run it like this:

```powershell
node process.js action myfile.txt "Hello world"
```

Here, `process.argv[2]` is `action`, `[3]` is the filename, and `[4]` is the content. If you’re passing `create` or another word instead, the file won’t be created and the code prints `Invalid Action!`.

Also, `myfile.txt` is created relative to the directory you run the command from—not necessarily beside the script. See the check in `process.js`.


Your command uses `create`, but your code only creates a file when the action is exactly `action`:

```js
if (action === 'action')
```

Change that check to:

```js
if (action === 'create')
    fs.writeFileSync(fileName, fileContent);
```

Then run:

```powershell
node process.js create intro.txt "Karachi is the city of light!"
```

The file will be created in the terminal’s current directory. If you want it next to `process.js`, first navigate to that folder in the terminal.