import { ApiKeyGuard } from './api-key.guard';
import { ConfigService } from '@nestjs/config';
import { ExecutionContext, UnauthorizedException } from '@nestjs/common';

describe('ApiKeyGuard', () => {
    let guard: ApiKeyGuard;
    let configService: ConfigService;

    beforeEach(() => {
        configService = {
            get: jest.fn().mockReturnValue('valid-key'),
        } as any;
        guard = new ApiKeyGuard(configService);
    });

    it('should be defined', () => {
        expect(guard).toBeDefined();
    });

    it('should return true if api key is valid', () => {
        const context = {
            switchToHttp: () => ({
                getRequest: () => ({
                    headers: { 'x-api-key': 'valid-key' },
                }),
            }),
        } as ExecutionContext;

        expect(guard.canActivate(context)).toBe(true);
    });

    it('should throw UnauthorizedException if api key is missing', () => {
        const context = {
            switchToHttp: () => ({
                getRequest: () => ({
                    headers: {},
                }),
            }),
        } as ExecutionContext;

        expect(() => guard.canActivate(context)).toThrow(UnauthorizedException);
    });

    it('should throw UnauthorizedException if api key is invalid', () => {
        const context = {
            switchToHttp: () => ({
                getRequest: () => ({
                    headers: { 'x-api-key': 'invalid-key' },
                }),
            }),
        } as ExecutionContext;

        expect(() => guard.canActivate(context)).toThrow(UnauthorizedException);
    });
});
