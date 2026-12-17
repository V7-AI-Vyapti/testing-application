import { ApiController } from '@available-tools/api-builder-tools/api-builder-api/hr/api.api';
import { CreateWorkerController } from '@available-tools/api-builder-tools/api-builder-api/workers/create_worker.api';
import { GetWorkersController } from '@available-tools/api-builder-tools/api-builder-api/hr/get_workers.api';
import { PatchWorkerTestController } from '@available-tools/api-builder-tools/api-builder-api/hr/patch_worker_test.api';
import { UpdateWorkerTestController } from '@available-tools/api-builder-tools/api-builder-api/hr/update_worker_test.api';
import { ApiService } from '@available-tools/api-builder-tools/api-builder-api/hr/api.api';
import { CreateWorkerService } from '@available-tools/api-builder-tools/api-builder-api/workers/create_worker.api';
import { GetWorkersService } from '@available-tools/api-builder-tools/api-builder-api/hr/get_workers.api';
import { PatchWorkerTestService } from '@available-tools/api-builder-tools/api-builder-api/hr/patch_worker_test.api';
import { UpdateWorkerTestService } from '@available-tools/api-builder-tools/api-builder-api/hr/update_worker_test.api';

export const apiBuilderApiControllers = [
    ApiController,
    CreateWorkerController,
    GetWorkersController,
    PatchWorkerTestController,
    UpdateWorkerTestController,
];

export const apiBuilderApiServices = [
    ApiService,
    CreateWorkerService,
    GetWorkersService,
    PatchWorkerTestService,
    UpdateWorkerTestService,
];
