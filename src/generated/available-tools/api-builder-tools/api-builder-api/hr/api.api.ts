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

export const ApiQuerySchema = z.object({});

export class ApiQueryDto extends createZodDto(ApiQuerySchema) {}

type RunApiServiceArgs = {
    query: ApiQueryDto;
};

@Injectable()
export class ApiService {
    async execute(args: RunApiServiceArgs): Promise<unknown> {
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
export class ApiController {
    constructor(private readonly service: ApiService) {}

    @RequirePermission('api', 'ss')
    @buildEndpoint({
        method: API_METHOD_TYPES.POST,
        path: '/worker',
        tags: ['Api Builder'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'api created',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async runApi(
        @Query() query: ApiQueryDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.execute({ query });
        return apiSuccess(data, {
            message: 'api created',
        });
    }
}
