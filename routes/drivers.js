const { drivers } = require('../data/store');

async function routes(fastify, options) {
  // GET all drivers
  fastify.get('/', async (request, reply) => {
    return { data: drivers, count: drivers.length };
  });

  // GET driver by ID
  fastify.get('/:id', async (request, reply) => {
    const driver = drivers.find(d => d.id === parseInt(request.params.id));
    if (!driver) {
      reply.code(404);
      return { error: 'Driver not found' };
    }
    return { data: driver };
  });

  // POST new driver
  fastify.post('/', async (request, reply) => {
    const { name, team, nationality, championships = 0 } = request.body;
    
    if (!name || !team || !nationality) {
      reply.code(400);
      return { error: 'Name, team, and nationality are required' };
    }

    const newDriver = {
      id: Math.max(...drivers.map(d => d.id)) + 1,
      name,
      team,
      nationality,
      championships
    };

    drivers.push(newDriver);
    reply.code(201);
    return { data: newDriver };
  });

  // PUT update driver
  fastify.put('/:id', async (request, reply) => {
    const driverIndex = drivers.findIndex(d => d.id === parseInt(request.params.id));
    if (driverIndex === -1) {
      reply.code(404);
      return { error: 'Driver not found' };
    }

    const { name, team, nationality, championships } = request.body;
    drivers[driverIndex] = { ...drivers[driverIndex], name, team, nationality, championships };
    
    return { data: drivers[driverIndex] };
  });

  // DELETE driver
  fastify.delete('/:id', async (request, reply) => {
    const driverIndex = drivers.findIndex(d => d.id === parseInt(request.params.id));
    if (driverIndex === -1) {
      reply.code(404);
      return { error: 'Driver not found' };
    }

    drivers.splice(driverIndex, 1);
    reply.code(204);
    return;
  });
}

module.exports = routes;
