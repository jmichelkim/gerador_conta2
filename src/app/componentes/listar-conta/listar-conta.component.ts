import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContaService } from '../../services/conta.service';
import { Conta } from '../../interfaces/conta';

@Component({
  selector: 'app-listar-conta',
  templateUrl: './listar-conta.component.html',
  styleUrls: ['./listar-conta.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class ListarContaComponent implements OnInit {
  private contaService = inject(ContaService);
  @Input() contas: Conta[] = [];

ngOnInit() {
  this.contaService.listarContas().subscribe({
    next: (dados) => {
      this.contas = dados;       // salva os dados
      // console.log(dados);        // exibe no console
    },
    error: (err) => console.error('Erro ao listar contas', err)
  });
}

}
