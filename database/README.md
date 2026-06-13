# Database

- `schema.sql`: creates all PostgreSQL tables and indexes.
- `seed.sql`: optional demo data.

Apply schema:
`psql -d realestate_crm -f database/schema.sql`

Optional seed:
`psql -d realestate_crm -f database/seed.sql`
