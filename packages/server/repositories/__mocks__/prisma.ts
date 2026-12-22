import { mockDeep } from 'jest-mock-extended';
import type { PrismaClient } from '../../generated/prisma';

export const prisma = mockDeep<PrismaClient>();
