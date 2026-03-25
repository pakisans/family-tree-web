export type { FilterList } from './base.types';

export interface ApiError {
  statusCode: number;
  message: string;
  errors?: Record<string, string[]>;
}

export interface NormalizedError {
  message: string;
  statusCode: number;
  errorCode?: string;
  fieldErrors?: Record<string, string[]>;
}
