import { RolesGuard } from './roles.guard';
import { Reflector } from '@nestjs/core';
import { ExecutionContext, ForbiddenException } from '@nestjs/common';
import { RoleType } from '../../common/enums/role-type.enum';

describe('RolesGuard', () => {
    let guard: RolesGuard;
    let reflector: Reflector;

    beforeEach(() => {
        reflector = {
            getAllAndOverride: jest.fn(),
        } as any;
        guard = new RolesGuard(reflector);
    });

    it('should be defined', () => {
        expect(guard).toBeDefined();
    });

    it('should return true if no roles required', () => {
        reflector.getAllAndOverride = jest.fn().mockReturnValue(null);
        const context = {
            getHandler: jest.fn(),
            getClass: jest.fn(),
        } as any;
        expect(guard.canActivate(context)).toBe(true);
    });

    it('should return true if user has required role', () => {
        reflector.getAllAndOverride = jest.fn().mockReturnValue([RoleType.ADMIN]);
        const context = {
            getHandler: jest.fn(),
            getClass: jest.fn(),
            switchToHttp: () => ({
                getRequest: () => ({
                    user: { role: { name: RoleType.ADMIN } },
                }),
            }),
        } as any;
        expect(guard.canActivate(context)).toBe(true);
    });

    it('should throw ForbiddenException if user lacks role', () => {
        reflector.getAllAndOverride = jest.fn().mockReturnValue([RoleType.ADMIN]);
        const context = {
            getHandler: jest.fn(),
            getClass: jest.fn(),
            switchToHttp: () => ({
                getRequest: () => ({
                    user: { role: { name: RoleType.CODER } },
                }),
            }),
        } as any;
        expect(() => guard.canActivate(context)).toThrow(ForbiddenException);
    });
});
