#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/79f0cf8a528abc254666acd20cc97509221c35f6216f0d72ca3f63f9d6cadaca/contract';
import endContract from '../../snapshots/79f0cf8a528abc254666acd20cc97509221c35f6216f0d72ca3f63f9d6cadaca/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/e18ea3db4ac2c62cf426af6abce46152dfacddc11a2295042c4b532f172c42bb/contract';
import startContract from '../../snapshots/e18ea3db4ac2c62cf426af6abce46152dfacddc11a2295042c4b532f172c42bb/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [this.dropNotNull({ schema: 'public', table: 'Employee', column: 'departmentId' })];
  }
}

MigrationCLI.run(import.meta.url, M);
