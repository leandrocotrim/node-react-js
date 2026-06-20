const { readFileSync } = require('fs');
const { join } = require('path');
const { mergeTypeDefs } = require('@graphql-tools/merge');
const { makeExecutableSchema } = require('@graphql-tools/schema');
const { DateTimeResolver, UUIDResolver } = require('graphql-scalars');

const loadSchema = (file) => readFileSync(join(__dirname, file), 'utf-8');

const typeDefs = mergeTypeDefs([
  loadSchema('scalars.graphql'),
  loadSchema('user.graphql'),
  loadSchema('board.graphql'),
  loadSchema('task.graphql'),
]);

const { resolvers } = require('../resolvers');

// Add custom scalar resolvers
resolvers.DateTime = DateTimeResolver;
resolvers.UUID = UUIDResolver;

const schema = makeExecutableSchema({ typeDefs, resolvers });

module.exports = { schema, typeDefs };
