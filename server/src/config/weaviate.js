import weaviate from 'weaviate-ts-client';
import dotenv from 'dotenv';

dotenv.config();

const client = weaviate.client({
  scheme: process.env.DB_SCHEME,
  host: process.env.DB_HOST,
});

export default client;  