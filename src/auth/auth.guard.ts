import { CanActivate, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthGuard implements CanActivate {

    constructor(private jwtService: JwtService) {} 


    async canActivate(context: any): Promise<boolean> {
        // Implement your authentication logic here
        // For example, check if the user is authenticated
        const request = context.switchToHttp().getRequest();
        const token = this.extractTokenFromHeader(request);

        if (!token) {
            throw new UnauthorizedException();
        }

        try{
        const payload = await this.jwtService.verifyAsync(token,{
            secret: process.env.JWT
        });

        request['user'] = payload; // Attach user info to request object
        }catch {
            throw new UnauthorizedException();
        }
        return !!request.user; // Assuming user is set on the request object
    }

    private extractTokenFromHeader(request: Request): string | undefined {
        const [type, token] = request.headers['authorization']?.split(" ") || [];
        return type === 'Bearer' ? token : undefined;
    }
}