import { Controller, Injectable, Query } from '@nestjs/common';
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

export const GetWorkersQuerySchema = z.object({});

export class GetWorkersQueryDto extends createZodDto(GetWorkersQuerySchema) {}

type RunGetWorkersServiceArgs = {
    query: GetWorkersQueryDto;
};

@Injectable()
export class GetWorkersService {
    async execute(args: RunGetWorkersServiceArgs): Promise<unknown> {
        const requestPayload = {
            ...args.query,
        };

        return requestPayload;
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class GetWorkersController {
    constructor(private readonly service: GetWorkersService) {}

    @RequirePermission('get_workers', 'view')
    @buildEndpoint({
        method: API_METHOD_TYPES.GET,
        path: '/workers',
        tags: ['Api Builder'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'workers fetched successfully',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async runGetWorkers(
        @Query() query: GetWorkersQueryDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.execute({ query });
        return apiSuccess(data, {
            message: 'workers fetched successfully',
        });
    }
}
