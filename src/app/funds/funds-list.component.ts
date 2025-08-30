import { Component, OnInit } from '@angular/core';
import { FondoService } from '../services/fondo.service';

@Component({
    selector: 'app-funds-list',
    templateUrl: './funds-list.component.html'
})
export class FundsListComponent implements OnInit {
    fondos: any[] = [];
    saldo: number = 0;
    selectedFundId: string | null = null;
    amount: number = 0;
    notifyMethod: string = 'EMAIL';

    constructor(private readonly service: FondoService) {}

    ngOnInit() {
        this.service.getFondos().subscribe(data => this.fondos = data);
        this.service.getSaldo().subscribe(saldo => this.saldo = saldo);
    }

    subscribe() {
        if (this.selectedFundId && this.amount > 0) {
        this.service.subscribe(this.selectedFundId, this.amount, this.notifyMethod).subscribe(
            () => {
            alert('Suscrito exitosamente');
            this.ngOnInit();
            },
            err => alert(err.error || 'Error al suscribirse')
        );
        } else {
        alert('Seleccione un fondo y especifique un monto válido');
        }
    }

    unsubscribe(fundId: string) {
        this.service.unsubscribe(fundId, this.notifyMethod).subscribe(
        () => {
            alert('Cancelado exitosamente');
            this.ngOnInit();
        },
        err => alert(err.error || 'Error al cancelar')
        );
    }
}