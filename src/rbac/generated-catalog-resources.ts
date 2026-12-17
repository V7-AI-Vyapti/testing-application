const GENERATED_CATALOG_RESOURCES = [
    { resource: 'api', actions: ['ss'] },
    { resource: 'create_worker', actions: ['create'] },
    { resource: 'external_users_ingest', actions: ['run'] },
    { resource: 'get_workers', actions: ['view'] },
    { resource: 'patch_worker_test', actions: ['update'] },
    { resource: 'update_worker_test', actions: ['update'] },
    { resource: 'worker', actions: ['create', 'delete', 'list', 'update', 'view'] },
] as const;

export { GENERATED_CATALOG_RESOURCES };
