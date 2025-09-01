import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CriarContaRequest } from '../../interfaces/criarContaRequest';
import { ContaService } from '../../services/conta.service';
import { NgxMaskDirective, NgxMaskPipe } from 'ngx-mask';

@Component({
  selector: 'app-criar-conta',
  standalone: true,
  imports: [CommonModule, FormsModule, NgxMaskDirective],
  templateUrl: './criar-conta.component.html',
  styleUrls: ['./criar-conta.component.css']
})
export class CriarContaComponent {

  private contaService = inject(ContaService);

  @Output() contaCriada = new EventEmitter<void>();

  novaConta: CriarContaRequest = {
    nome: '',
    cpf: '',
    endereco: '',
    telefone: '',
    cep: ''
  };


mensagemSucesso: string | null = null; // Adicione essa variável no componente

criarConta(contaForm: any) {
  if (contaForm.invalid) return;

  this.novaConta.nome = this.novaConta.nome.toUpperCase();
  this.novaConta.endereco = this.novaConta.endereco.toUpperCase();

  this.contaService.criarConta(this.novaConta).subscribe({
    next: (res: any) => {
      // Aqui vamos montar a mensagem de sucesso
      this.mensagemSucesso = `Conta criada com sucesso para o cliente ${this.novaConta.nome} ✅`;

      // Limpa o formulário
      this.novaConta = { nome: '', cpf: '', endereco: '', telefone: '', cep: '' };
      contaForm.resetForm();
      this.modalAberto = false;
      this.contaCriada.emit();

      // Esconde a mensagem após 4 segundos
      setTimeout(() => this.mensagemSucesso = null, 4000);
    },
    error: (err) => {
      console.error('Erro ao criar conta', err);
      alert('Erro ao criar conta. Tente novamente.');
    }
  });
}


  modalAberto = false;

abrirModal() {
  this.modalAberto = true;
}

fecharModal() {
  this.modalAberto = false;
}

criarContaPronta() {
  const novaConta: CriarContaRequest = {
    nome: 'Jose Silva Ramos',
    cpf: '12345678901',
    endereco: 'Rua das Palmeiras, 100',
    telefone: '(11) 99999-9999',
    cep: '31210990'
  };

  novaConta.nome = novaConta.nome.toUpperCase();
  novaConta.endereco = novaConta.endereco.toUpperCase();

  this.contaService.criarConta(novaConta).subscribe({
    next: () => {
      this.mensagemSucesso = `Conta criada com sucesso para o cliente ${novaConta.nome} ✅`;
      this.novaConta = { nome: '', cpf: '', endereco: '', telefone: '', cep: '' };
      this.contaCriada.emit();

      // Esconde a mensagem após 4 segundos
      setTimeout(() => this.mensagemSucesso = null, 4000);
    },
    error: (err) => {
      console.error('Erro ao criar conta', err);
      alert('Erro ao criar conta. Tente novamente.');
    }
  });
}



  }; // FIM

