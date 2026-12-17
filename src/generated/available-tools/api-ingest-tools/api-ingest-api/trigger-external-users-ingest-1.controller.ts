import { Body, Controller, Inject, Injectable } from '@nestjs/common';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';
import { DataSource } from 'typeorm';
import { buildEndpoint } from '@vyapti/core/custom_api';
import {
    apiSuccess,
    type ApiSuccessResponse,
} from '@vyapti/core/custom_api_response';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { InjectQueue } from '@nestjs/bullmq';
import type { Queue } from 'bullmq';
import {
    createProcessEntity,
    PROCESS_STATUS,
} from '@vyapti/core/file-ingest-tool-utils';
import {
    EXTERNAL_USERS_INGEST_1_QUEUE,
    EXTERNAL_USERS_INGEST_1_JOB,
} from '@available-tools/api-ingest-tools/api-ingest-worker/external-users-ingest-1.worker';

export const TriggerExternalUsersIngestRequestSchema = z.record(
    z.string(),
    z.unknown(),
);

export class TriggerExternalUsersIngestRequestDto extends createZodDto(
    TriggerExternalUsersIngestRequestSchema,
) {}

type TriggerExternalUsersIngestResponse = {
    process_id: number;
    job_id: string;
    status: 'queued';
};

@Injectable()
export class TriggerExternalUsersIngestService {
    constructor(
        @InjectQueue(EXTERNAL_USERS_INGEST_1_QUEUE)
        private readonly queue: Queue,
        @Inject(DataSource)
        private readonly dataSource: DataSource,
    ) {}

    async enqueue(
        body: TriggerExternalUsersIngestRequestDto,
    ): Promise<TriggerExternalUsersIngestResponse> {
        const requestPayload = body;
        const processName = 'external_users_ingest_' + String(Date.now());
        const processId = await createProcessEntity({
            dataSource: this.dataSource,
            process_name: processName,
            process_status_name: PROCESS_STATUS.QUEUED,
            tool_type_name: 'api_ingest_protocol',
            tool_name: 'external_users_ingest',
            process_metadata: {
                request_payload: requestPayload,
                target_entity_name: 'worker',
            },
            description: 'external_users_ingest API ingest',
        });
        const job = await this.queue.add(EXTERNAL_USERS_INGEST_1_JOB, {
            process_id: processId,
            request_payload: requestPayload,
        });
        return {
            process_id: processId,
            job_id: String(job.id),
            status: 'queued',
        };
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class TriggerExternalUsersIngestController {
    constructor(private readonly service: TriggerExternalUsersIngestService) {}

    @RequirePermission('external_users_ingest', 'run')
    @buildEndpoint({
        method: API_METHOD_TYPES.POST,
        path: '/ingest/api/multiply-numbers',
        tags: ['Api Ingest'],
        responses: {
            [HTTP_STATUS_CODES.CREATED]: 'external_users_ingest queued',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async triggerExternalUsersIngest(
        @Body() body: TriggerExternalUsersIngestRequestDto,
    ): Promise<ApiSuccessResponse<TriggerExternalUsersIngestResponse>> {
        const data = await this.service.enqueue(body);
        return apiSuccess(data, {
            message: 'external_users_ingest queued',
        });
    }
}
