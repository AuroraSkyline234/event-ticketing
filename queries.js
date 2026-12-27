printjson(db.events.findOne(
  { _id: 301 },
  { title: 1, startsAt: 1, venue: 1, ticketTiers: 1 }
));

printjson(db.events.find(
  {
    "venue.city": "Astana",
    startsAt: {
      $gte: "2027-06-01T00:00:00+05:00",
      $lt:  "2027-07-01T00:00:00+05:00"
    }
  },
  { title: 1, startsAt: 1, "venue.name": 1 }
).sort({ startsAt: 1 }).limit(20).toArray());

printjson(db.orders.find(
  { attendeeId: 201 },
  { eventId: 1, tierId: 1, quantity: 1, totalPrice: 1,
    status: 1, createdAt: 1 }
).sort({ createdAt: -1 }).limit(10).toArray());
