import { ExceptionFilter, ArgumentsHost } from '@nestjs/common';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
export declare class PrismaExceptionFilter implements ExceptionFilter {
    private logger;
    catch(exception: PrismaClientKnownRequestError, host: ArgumentsHost): any;
}
