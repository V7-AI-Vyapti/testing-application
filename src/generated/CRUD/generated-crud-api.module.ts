import { Module } from '@nestjs/common';
import {
    CreateWorkerController,
    CreateWorkerService,
} from '@generated-crud/worker/create_worker.api';
import {
    DeleteWorkerController,
    DeleteWorkerService,
} from '@generated-crud/worker/delete_worker.api';
import {
    ListWorkerController,
    ListWorkerService,
} from '@generated-crud/worker/list_worker.api';
import {
    UpdateWorkerController,
    UpdateWorkerService,
} from '@generated-crud/worker/update_worker.api';
import {
    ViewWorkerController,
    ViewWorkerService,
} from '@generated-crud/worker/view_worker.api';

@Module({
    controllers: [
        CreateWorkerController,
        DeleteWorkerController,
        ListWorkerController,
        UpdateWorkerController,
        ViewWorkerController,
    ],
    providers: [
        CreateWorkerService,
        DeleteWorkerService,
        ListWorkerService,
        UpdateWorkerService,
        ViewWorkerService,
    ],
})
export class GeneratedCrudApiModule {}
