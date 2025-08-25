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

  mensagemSucesso: string | null = null;

  contaSelecionada: Conta | null = null;

  contaParaEncerrar: Conta | null = null;

  tipoAcao: 'excluir' | 'encerrar' | null = null;

// ngOnInit() {
//   this.contaService.listarContas().subscribe({
//     next: (dados) => {
//       this.contas = dados;       // salva os dados
//       // console.log(dados);        // exibe no console
//     },
//     error: (err) => console.error('Erro ao listar contas', err)
//   });
// }

ngOnInit() {
    this.carregarContas();
  }

  carregarContas() {
    this.contaService.listarContas().subscribe({
      next: (dados) => this.contas = dados,
      error: (err) => console.error('Erro ao listar contas', err)
    });
  }

  abrirModal(conta: Conta) {
    this.contaSelecionada = conta;
  }

  fecharModal() {
    this.contaSelecionada = null;
  }

  confirmarExclusao() {
    if (!this.contaSelecionada) return;

    this.contaService.excluirConta(this.contaSelecionada.id).subscribe({
      next: () => {
        this.mensagemSucesso = `Conta número ${this.contaSelecionada?.numeroConta} do cliente ${this.contaSelecionada?.cliente.nomeCliente} excluída com sucesso ✅`;
        this.contaSelecionada = null;
        this.carregarContas();

        // Esconde a mensagem após 4 segundos
        setTimeout(() => this.mensagemSucesso = null, 4000);
      },
      error: (err) => console.error('Erro ao excluir conta', err)
    });
  }

abrirModalEncerrar(conta: Conta) {
  this.contaParaEncerrar = conta;
}

fecharModalEncerrar() {
  this.contaParaEncerrar = null;
}

confirmarEncerramento() {
  if (!this.contaParaEncerrar) return;

  this.contaService.encerrarConta(this.contaParaEncerrar.id).subscribe({
    next: () => {
      this.mensagemSucesso = `Conta número ${this.contaParaEncerrar?.numeroConta} do cliente ${this.contaParaEncerrar?.cliente.nomeCliente} encerrada com sucesso ✅`;
      this.contaParaEncerrar = null;
      this.carregarContas();

      // Esconde a mensagem após 5 segundos
      setTimeout(() => this.mensagemSucesso = null, 5000);
    },
    error: (err) => console.error('Erro ao encerrar conta', err)
  });
}
} // FIM
