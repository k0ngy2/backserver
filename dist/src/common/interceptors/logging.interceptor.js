"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoggingInterceptor = void 0;
const common_1 = require("@nestjs/common");
const operators_1 = require("rxjs/operators");
let LoggingInterceptor = class LoggingInterceptor {
    logger = new common_1.Logger('HTTP');
    intercept(context, next) {
        if (process.env.NODE_ENV === 'production') {
            return next.handle();
        }
        const request = context.switchToHttp().getRequest();
        const { method, url } = request;
        const userAgent = request.get('user-agent') || 'unknown';
        const startTime = Date.now();
        this.logger.log(`📍 ${method} ${url} - User Agent: ${userAgent}`);
        return next.handle().pipe((0, operators_1.tap)({
            next: (data) => {
                const duration = Date.now() - startTime;
                this.logger.log(`✅ ${method} ${url} - ${duration}ms`);
                if (data) {
                    this.logger.debug(`📤 Response: ${JSON.stringify(data)}`);
                }
            },
            error: (error) => {
                const duration = Date.now() - startTime;
                const errorMessage = error.message || error.toString();
                this.logger.error(`❌ ${method} ${url} - ${duration}ms - ${errorMessage}`);
            },
        }));
    }
};
exports.LoggingInterceptor = LoggingInterceptor;
exports.LoggingInterceptor = LoggingInterceptor = __decorate([
    (0, common_1.Injectable)()
], LoggingInterceptor);
//# sourceMappingURL=logging.interceptor.js.map