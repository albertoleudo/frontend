import { Component, OnInit } from '@angular/core';
import { FondoService } from '../services/fondo.service';

@Component({
    selector: 'app-transactions',
    templateUrl: './transactions.component.html'
})
export class TransactionsComponent implements OnInit {
    transacciones: any[] = [];

    constructor(private readonly service: FondoService) {}

    ngOnInit() {
        this.service.getHistorial().subscribe(data => this.transacciones = data);
    }
}