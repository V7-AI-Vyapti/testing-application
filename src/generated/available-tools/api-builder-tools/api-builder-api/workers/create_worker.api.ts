import { Body, Controller, Injectable, Query } from '@nestjs/common';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';
import { buildEndpoint } from '@vyapti/core/custom_api';
import {
    apiSuccess,
    type ApiSuccessResponse,
} from '@vyapti/core/custom_api_response';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const CreateWorkerQuerySchema = z.object({});

export class CreateWorkerQueryDto extends createZodDto(
    CreateWorkerQuerySchema,
) {}

export const CreateWorkerBodySchema = z.object({
    worker_name: z.string(),
    email: z.string(),
    department: z.string(),
});

export class CreateWorkerBodyDto extends createZodDto(CreateWorkerBodySchema) {}

type RunCreateWorkerServiceArgs = {
    query: CreateWorkerQueryDto;
    body?: CreateWorkerBodyDto;
};

@Injectable()
export class CreateWorkerService {
    async execute(args: RunCreateWorkerServiceArgs): Promise<unknown> {
        const requestPayload = {
            ...args.query,
            ...(args.body ?? {}),
        };

        return requestPayload;
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class CreateWorkerController {
    constructor(private readonly service: CreateWorkerService) {}

    @RequirePermission('create_worker', 'create')
    @buildEndpoint({
        method: API_METHOD_TYPES.POST,
        path: '/workers',
        tags: ['Api Builder'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'Worker created successfully',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async runCreateWorker(
        @Query() query: CreateWorkerQueryDto,
        @Body() body: CreateWorkerBodyDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.execute({ query, body });
        return apiSuccess(data, {
            message: 'Worker created successfully',
        });
    }
}
