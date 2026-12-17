import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Worker extends CustomTypeormEntityBase {
    static tableName = 'worker';
    worker_id = CustomTypeormFields.AutoPK({ db_column: 'worker_id' });
    department = CustomTypeormFields.CharacterString({
        db_column: 'department',
    });
    email = CustomTypeormFields.CharacterString({ db_column: 'email' });
    worker_name = CustomTypeormFields.CharacterString({
        db_column: 'worker_name',
    });
    salary = CustomTypeormFields.Decimal({ db_column: 'salary' });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}
