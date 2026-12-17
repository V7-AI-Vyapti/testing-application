import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import {
    apiIngestApiControllers,
    apiIngestApiServices,
} from '@available-tools/api-ingest-tools/api-ingest-api';
import {
    ExternalUsersIngestWorker,
    EXTERNAL_USERS_INGEST_1_QUEUE,
} from '@available-tools/api-ingest-tools/api-ingest-worker/external-users-ingest-1.worker';

@Module({
    imports: [
        BullModule.forRoot({
            connection: {
                host: process.env.QUEUE_REDIS_HOST ?? '127.0.0.1',
                port: Number.parseInt(
                    process.env.QUEUE_REDIS_PORT ?? '6379',
                    10,
                ),
                username: process.env.QUEUE_REDIS_USERNAME || undefined,
                password: process.env.QUEUE_REDIS_PASSWORD || undefined,
                db: Number.parseInt(process.env.QUEUE_REDIS_DB ?? '0', 10),
                maxRetriesPerRequest: null,
            },
        }),
        BullModule.registerQueue({ name: EXTERNAL_USERS_INGEST_1_QUEUE }),
    ],
    controllers: [...apiIngestApiControllers],
    providers: [...apiIngestApiServices, ExternalUsersIngestWorker],
    exports: [...apiIngestApiServices],
})
export class ApiIngestToolsModule {}
