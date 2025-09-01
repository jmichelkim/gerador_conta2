import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContaService } from '../../services/conta.service';
import { Conta } from '../../interfaces/conta';
import { CriarContaRequest } from '../../interfaces/criarContaRequest';
import { FormsModule } from '@angular/forms';
import { NgxMaskDirective, NgxMaskPipe } from 'ngx-mask';

@Component({
  selector: 'app-listar-conta',
  templateUrl: './listar-conta.component.html',
  styleUrls: ['./listar-conta.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NgxMaskDirective,
    NgxMaskPipe
  ]
})
export class ListarContaComponent implements OnInit {
  private contaService = inject(ContaService);
  @Input() contas: Conta[] = [];

  mensagemSucesso: string | null = null;

  contaSelecionada: Conta | null = null;

  contaParaEncerrar: Conta | null = null;

  tipoAcao: 'excluir' | 'encerrar' | null = null;

  modalAlterarAberto: boolean = false; // controla se o modal

  contaParaAlterar: CriarContaRequest & { id: number } | null = null;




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
      next: (res: any) => {
        this.mensagemSucesso = `Conta número ${this.contaSelecionada?.numeroConta} do cliente ${this.contaSelecionada?.cliente.nomeCliente} excluída com sucesso ✅`;
        this.contaSelecionada = null;
        this.carregarContas();

        // Esconde a mensagem após 4 segundos
        setTimeout(() => this.mensagemSucesso = null, 4000);
      },
      error: (err) => {
        console.error('Erro ao excluir conta', err);
        alert('Erro ao excluir conta. Tente novamente.');
      }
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



// Método para abrir o modal de alteração
abrirModalAlterar(conta: any) {
   this.contaParaAlterar = {
      id: conta.id,
      nome: conta.cliente.nomeCliente,
      cpf: conta.cliente.cpfCliente,
      endereco: conta.cliente.endereco,
      telefone: conta.cliente.telefone,
      cep: conta.cliente.cep
    };
  this.modalAlterarAberto = true;
}

// Método para fechar o modal de alteração
fecharModalAlterar() {
  this.modalAlterarAberto = false;
  this.contaParaAlterar = null;
}


alterarConta(contaForm: any) {
  if (!this.contaParaAlterar || contaForm.invalid) return;

  // Coloca nomes e endereços em maiúsculo
  this.contaParaAlterar.nome = this.contaParaAlterar.nome.toUpperCase();
  this.contaParaAlterar.endereco = this.contaParaAlterar.endereco.toUpperCase();

  // Chama o serviço para fazer o PUT
  this.contaService.alterarConta(this.contaParaAlterar).subscribe({
    next: () => {
      this.mensagemSucesso = `Conta alterada com sucesso para o cliente ${this.contaParaAlterar?.nome} ✅`;
      this.modalAlterarAberto = false;
      this.carregarContas(); // Atualiza a lista
      setTimeout(() => this.mensagemSucesso = null, 4000);
    },
    error: (err) => {
      console.error('Erro ao alterar conta', err);
      alert('Erro ao alterar conta. Tente novamente.');
    }
  });
}



} // FIM
