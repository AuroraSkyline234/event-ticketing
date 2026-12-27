# Event Ticketing

Advanced Databases (NoSQL) • Topic 12 • SE-2521

Bolat Islam and Sultanbek Rozym

## Assignment 3 — Data Modeling

The project models concert ticket sales in MongoDB. Each event contains its ticket tiers. Orders link buyers to an event and a tier.

- [Report](docs/a3/A3_Bolat_Islam_SE-2521.docx)
- [Entity relationship diagram](docs/a3/ERD.png)
- [Collection relationship diagram](docs/a3/CRD.png)
- [JSON samples](data/samples)
- [MongoDB queries](queries.js)

To try the queries, insert each JSON sample into a test collection named after the file without its extension. Select the test database in mongosh and run `load("queries.js")` from the repository root. The queries only read data.
