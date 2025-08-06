import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, tap } from "rxjs";
import { AuthService } from "./auth.service";

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

    constructor(private authService: AuthService) {}

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        const authToken = this.authService.getToken();
    if (req.url.includes('testologia.ru')) {
        return next.handle(req); // отправляем запрос без изменений
    }
        const authReq = req.clone({
            headers: req.headers.set('Authorization', authToken)
        });

        return next.handle(authReq).pipe(
            tap({
                next: (event) => {
                    if (event instanceof HttpResponse) {
                        console.log(event)
                        }
                    }
                }
            )
        )
    }//можно добавить реффреш токен тут
}//нужно запровайдить на уровне модуля - идем в апп модуль. Работает до отправки запроса