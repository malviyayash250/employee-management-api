import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { db } from './db.js';
@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  readonly client = db;
  readonly orm = db.orm;
  readonly sql = db.sql;

  async onModuleInit(): Promise<void> {
    await this.$connect();
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }

  async $connect(): Promise<void> {
    await db.connect();
  }

  async $disconnect(): Promise<void> {
    await db.close();
  }
  
}
