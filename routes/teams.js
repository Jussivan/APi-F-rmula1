const { teams } = require('../data/store');

async function routes(fastify, options) {
  // GET all teams
  fastify.get('/', async (request, reply) => {
    return { data: teams, count: teams.length };
  });

  // GET team by ID
  fastify.get('/:id', async (request, reply) => {
    const team = teams.find(t => t.id === parseInt(request.params.id));
    if (!team) {
      reply.code(404);
      return { error: 'Team not found' };
    }
    return { data: team };
  });

  // POST new team
  fastify.post('/', async (request, reply) => {
    const { name, country, championships = 0, principal } = request.body;
    
    if (!name || !country || !principal) {
      reply.code(400);
      return { error: 'Name, country, and principal are required' };
    }

    const newTeam = {
      id: Math.max(...teams.map(t => t.id)) + 1,
      name,
      country,
      championships,
      principal
    };

    teams.push(newTeam);
    reply.code(201);
    return { data: newTeam };
  });

  // PUT update team
  fastify.put('/:id', async (request, reply) => {
    const teamIndex = teams.findIndex(t => t.id === parseInt(request.params.id));
    if (teamIndex === -1) {
      reply.code(404);
      return { error: 'Team not found' };
    }

    const { name, country, championships, principal } = request.body;
    teams[teamIndex] = { ...teams[teamIndex], name, country, championships, principal };
    
    return { data: teams[teamIndex] };
  });

  // DELETE team
  fastify.delete('/:id', async (request, reply) => {
    const teamIndex = teams.findIndex(t => t.id === parseInt(request.params.id));
    if (teamIndex === -1) {
      reply.code(404);
      return { error: 'Team not found' };
    }

    teams.splice(teamIndex, 1);
    reply.code(204);
    return;
  });
}

module.exports = routes;
