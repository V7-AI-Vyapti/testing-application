import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import { DataSource } from 'typeorm';
import type { Job } from 'bullmq';
import {
    http_request,
    create_list_of_dict_from_list_of_strings,
    strip_fields,
    multiply,
} from '@vyapti/function-registry';
import {
    bindUpdateProcessStatus,
    PROCESS_STATUS,
    runWithProcessStatus,
} from '@vyapti/core/file-ingest-tool-utils';
import { bulk_insert_entity_records } from '@vyapti/core';

type ExternalUsersIngestJobData = {
    process_id: number;
    request_payload: Record<string, unknown>;
};

const EXTERNAL_USERS_INGEST_1_QUEUE = 'api_ingest_external_users_ingest_1';
const EXTERNAL_USERS_INGEST_1_JOB =
    'api_ingest_protocol_external_users_ingest_data';

@Processor(EXTERNAL_USERS_INGEST_1_QUEUE)
export class ExternalUsersIngestWorker extends WorkerHost {
    constructor(
        @Inject(DataSource)
        private readonly dataSource: DataSource,
    ) {
        super();
    }

    async process(job: Job<ExternalUsersIngestJobData>): Promise<void> {
        if (job.name !== EXTERNAL_USERS_INGEST_1_JOB) {
            return;
        }

        const updateProcessStatusForJob = bindUpdateProcessStatus({
            dataSource: this.dataSource,
        });

        await runWithProcessStatus({
            job: job,
            task: this.runExternalUsersIngest.bind(this),
            updateProcessStatus: updateProcessStatusForJob,
            runningStatus: PROCESS_STATUS.RUNNING,
            successStatus: PROCESS_STATUS.SUCCESS,
            failedStatus: PROCESS_STATUS.FAILED,
        });
    }

    private async runExternalUsersIngest(
        job: Job<ExternalUsersIngestJobData>,
    ): Promise<Record<string, unknown>> {
        const response = await http_request({
            url: 'https://jsonplaceholder.typicode.com/users',
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        });

        // generated tool_details chain
        let records = create_list_of_dict_from_list_of_strings({
            listOfStrings: ['Vinay', 'Aman', 'Rahul'],
            key: 'name',
        });
        records = strip_fields({
            records: records,
            fields: ['name', 'username', 'email', 'phone', 'website'],
            chars: '',
        });
        let result = multiply({ a: 10, b: 5 });

        await bulk_insert_entity_records({
            dataSource: this.dataSource,
            entityName: 'worker',
            data: result,
        });
        const ingestedRecordCount = Array.isArray(result) ? result.length : 1;
        return {
            process_id: job.data.process_id,
            result: result,
            ingested_record_count: ingestedRecordCount,
        };
    }
}

export { EXTERNAL_USERS_INGEST_1_QUEUE, EXTERNAL_USERS_INGEST_1_JOB };
