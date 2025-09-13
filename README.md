# Formula 1 API

A lightweight and efficient API for Formula 1 data using Node.js and Fastify.

## Installation

```bash
npm install
```

## Usage

```bash
# Development mode
npm run dev

# Production mode
npm start
```

The API will be available at `http://localhost:3000`

## Endpoints

### Drivers
- `GET /api/drivers` - Get all drivers
- `GET /api/drivers/:id` - Get driver by ID
- `POST /api/drivers` - Create new driver
- `PUT /api/drivers/:id` - Update driver
- `DELETE /api/drivers/:id` - Delete driver

### Teams
- `GET /api/teams` - Get all teams
- `GET /api/teams/:id` - Get team by ID
- `POST /api/teams` - Create new team
- `PUT /api/teams/:id` - Update team
- `DELETE /api/teams/:id` - Delete team

### Races
- `GET /api/races` - Get all races
- `GET /api/races/:id` - Get race by ID
- `POST /api/races` - Create new race
- `PUT /api/races/:id` - Update race
- `DELETE /api/races/:id` - Delete race

### Health Check
- `GET /api/health` - API health status

## Example Usage

```bash
# Get all drivers
curl http://localhost:3000/api/drivers

# Create a new driver
curl -X POST http://localhost:3000/api/drivers \
  -H "Content-Type: application/json" \
  -d '{"name":"Lando Norris","team":"McLaren","nationality":"British"}'
```