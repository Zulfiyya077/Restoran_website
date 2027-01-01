import type { MigrationInterface, QueryRunner } from 'typeorm';

export class AddReservationNotes1798785764438 implements MigrationInterface {
  name = 'AddReservationNotes1798785764438';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "reservations"
            ADD COLUMN "notes" character varying(400) NOT NULL DEFAULT ''
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "reservations" DROP COLUMN "notes"
        `);
  }
}
