import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Conta } from '../../interfaces/conta';
import { ContaService } from '../../services/conta.service';
import { CriarContaComponent } from '../criar-conta/criar-conta.component';
import { ListarContaComponent } from '../listar-conta/listar-conta.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tela-conta',
  templateUrl: './tela-conta.component.html',
  styleUrls: ['./tela-conta.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, CriarContaComponent, ListarContaComponent]
})
export class TelaContaComponent implements OnInit {
  private contaService = inject(ContaService);

  contas: Conta[] = [];

  ngOnInit() {
    this.atualizarContas();
  }

  atualizarContas() {
    this.contaService.listarContas().subscribe({
      next: (dados) => this.contas = dados,
      error: (err) => console.error('Erro ao listar contas', err)
    });
  }
}
