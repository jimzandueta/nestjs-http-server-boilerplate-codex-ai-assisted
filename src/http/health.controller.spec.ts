import { HealthController } from './health.controller';

describe('HealthController', () => {
  it('should return an ok status with an ISO timestamp', () => {
    const controller = new HealthController();
    const response = controller.getHealth();

    expect(response.status).toBe('ok');
    expect(() => new Date(response.timestamp).toISOString()).not.toThrow();
  });
});
