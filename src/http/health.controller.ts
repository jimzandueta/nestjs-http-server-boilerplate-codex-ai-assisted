import { Controller, Get } from '@nestjs/common';

interface HealthResponse {
  status: 'ok';
  timestamp: string;
}

/**
 * Provides a lightweight health endpoint for local and runtime checks.
 */
@Controller('health')
export class HealthController {
  /**
   * Returns process-level liveness information.
   */
  @Get()
  public getHealth(): HealthResponse {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
    };
  }
}
