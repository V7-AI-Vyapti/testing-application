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

export const UpdateWorkerTestQuerySchema = z.object({});

export class UpdateWorkerTestQueryDto extends createZodDto(
    UpdateWorkerTestQuerySchema,
) {}

export const UpdateWorkerTestBodySchema = z.object({
    worker_name: z.string(),
    email: z.string(),
    department: z.string(),
});

export class UpdateWorkerTestBodyDto extends createZodDto(
    UpdateWorkerTestBodySchema,
) {}

type RunUpdateWorkerTestServiceArgs = {
    query: UpdateWorkerTestQueryDto;
    body?: UpdateWorkerTestBodyDto;
};

@Injectable()
export class UpdateWorkerTestService {
    async execute(args: RunUpdateWorkerTestServiceArgs): Promise<unknown> {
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
export class UpdateWorkerTestController {
    constructor(private readonly service: UpdateWorkerTestService) {}

    @RequirePermission('update_worker_test', 'update')
    @buildEndpoint({
        method: API_METHOD_TYPES.PUT,
        path: '/worker',
        tags: ['Api Builder'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'worker updated succesfully',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async runUpdateWorkerTest(
        @Query() query: UpdateWorkerTestQueryDto,
        @Body() body: UpdateWorkerTestBodyDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.execute({ query, body });
        return apiSuccess(data, {
            message: 'worker updated succesfully',
        });
    }
}
