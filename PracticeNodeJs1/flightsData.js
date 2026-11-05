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



// const flights = [
//   {
//     flightNumber: "PK787",
//     airline: "Pakistan International Airlines",
//     aircraft: "Boeing 777-300ER",
//     status: "Scheduled",
//     departure: {
//       airport: "Jinnah International Airport (KHI)",
//       city: "Karachi",
//       country: "Pakistan",
//       terminal: "M",
//       gate: "22",
//       scheduledTime: "2026-11-06T13:00:00Z",
//       estimatedTime: "2026-11-06T13:00:00Z"
//     },
//     arrival: {
//       airport: "London Heathrow Airport (LHR)",
//       city: "London",
//       country: "United Kingdom",
//       terminal: "2",
//       gate: "B36",
//       scheduledTime: "2026-11-06T17:45:00Z",
//       estimatedTime: "2026-11-06T18:00:00Z"
//     },
//     durationMinutes: 465,
//     passengerCapacity: 393,
//     baggageAllowance: {
//       checkedKg: 30,
//       cabinKg: 7
//     }
//   }
// ];
