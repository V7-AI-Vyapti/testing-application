import { buildEntitySchema } from '@vyapti/core';
import { Worker } from './worker.entity';

export const entitySchemas = [buildEntitySchema(Worker)];
