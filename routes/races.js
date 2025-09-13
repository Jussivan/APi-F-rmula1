const { races } = require('../data/store');

async function routes(fastify, options) {
  // GET all races
  fastify.get('/', async (request, reply) => {
    return { data: races, count: races.length };
  });

  // GET race by ID
  fastify.get('/:id', async (request, reply) => {
    const race = races.find(r => r.id === parseInt(request.params.id));
    if (!race) {
      reply.code(404);
      return { error: 'Race not found' };
    }
    return { data: race };
  });

  // POST new race
  fastify.post('/', async (request, reply) => {
    const { name, country, circuit, date } = request.body;
    
    if (!name || !country || !circuit || !date) {
      reply.code(400);
      return { error: 'Name, country, circuit, and date are required' };
    }

    const newRace = {
      id: Math.max(...races.map(r => r.id)) + 1,
      name,
      country,
      circuit,
      date
    };

    races.push(newRace);
    reply.code(201);
    return { data: newRace };
  });

  // PUT update race
  fastify.put('/:id', async (request, reply) => {
    const raceIndex = races.findIndex(r => r.id === parseInt(request.params.id));
    if (raceIndex === -1) {
      reply.code(404);
      return { error: 'Race not found' };
    }

    const { name, country, circuit, date } = request.body;
    races[raceIndex] = { ...races[raceIndex], name, country, circuit, date };
    
    return { data: races[raceIndex] };
  });

  // DELETE race
  fastify.delete('/:id', async (request, reply) => {
    const raceIndex = races.findIndex(r => r.id === parseInt(request.params.id));
    if (raceIndex === -1) {
      reply.code(404);
      return { error: 'Race not found' };
    }

    races.splice(raceIndex, 1);
    reply.code(204);
    return;
  });
}

module.exports = routes;
