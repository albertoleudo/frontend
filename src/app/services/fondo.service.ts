import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class FondoService {
    private readonly apiUrl = 'http://localhost:8080/api';
    private readonly accountId = '1';

    constructor(private readonly http: HttpClient) { }

    getFondos(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/funds`);
    }

    subscribe(fundId: string, amount: number, notifyMethod: string): Observable<any> {
        let params = new HttpParams()
        .set('accountId', this.accountId)
        .set('fundId', fundId)
        .set('amount', amount.toString())
        .set('notifyMethod', notifyMethod);

        return this.http.post(`${this.apiUrl}/subscribe`, null, { params });
    }

    unsubscribe(fundId: string, notifyMethod: string): Observable<any> {
        let params = new HttpParams()
        .set('accountId', this.accountId)
        .set('fundId', fundId)
        .set('notifyMethod', notifyMethod);

        return this.http.post(`${this.apiUrl}/unsubscribe`, null, { params });
    }

    getHistorial(): Observable<any[]> {
        let params = new HttpParams().set('accountId', this.accountId);
        return this.http.get<any[]>(`${this.apiUrl}/history`, { params });
    }

    getSaldo(): Observable<number> {
        return new Observable(observer => observer.next(500000));
    }
}