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

export const PatchWorkerTestQuerySchema = z.object({});

export class PatchWorkerTestQueryDto extends createZodDto(
    PatchWorkerTestQuerySchema,
) {}

export const PatchWorkerTestBodySchema = z.object({
    worker_name: z.string(),
    department: z.string(),
});

export class PatchWorkerTestBodyDto extends createZodDto(
    PatchWorkerTestBodySchema,
) {}

type RunPatchWorkerTestServiceArgs = {
    query: PatchWorkerTestQueryDto;
    body?: PatchWorkerTestBodyDto;
};

@Injectable()
export class PatchWorkerTestService {
    async execute(args: RunPatchWorkerTestServiceArgs): Promise<unknown> {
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
export class PatchWorkerTestController {
    constructor(private readonly service: PatchWorkerTestService) {}

    @RequirePermission('patch_worker_test', 'update')
    @buildEndpoint({
        method: API_METHOD_TYPES.PATCH,
        path: '/worker',
        tags: ['Api Builder'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'worker partially updated successfully',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async runPatchWorkerTest(
        @Query() query: PatchWorkerTestQueryDto,
        @Body() body: PatchWorkerTestBodyDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.execute({ query, body });
        return apiSuccess(data, {
            message: 'worker partially updated successfully',
        });
    }
}
