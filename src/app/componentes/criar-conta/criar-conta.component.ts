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


  // criarConta(contaForm: any) {

  //   this.novaConta.nome = this.novaConta.nome.toUpperCase();
  //   this.novaConta.endereco = this.novaConta.endereco.toUpperCase();

  //   console.log('JSON enviado:', this.novaConta); // <-- Aqui você vê o que está indo para a API

  //   this.contaService.criarConta(this.novaConta).subscribe({
  //     next: () => {
  //       alert('Conta criada com sucesso!');
  //       this.contaCriada.emit();

  //       contaForm.resetForm();

  //       // Resetar o formulário
  //       this.novaConta = {
  //         nome: '',
  //         cpf: '',
  //         endereco: '',
  //         telefone: '',
  //         cep: ''
  //       };
  //     },
  //     error: (err) => {
  //       console.error('Erro ao criar conta', err);
  //       alert('Erro ao criar conta. Tente novamente.');
  //     }
  //   });
  // }

  criarContaPronta() {

    const novaConta: CriarContaRequest  = {
      nome: 'Jose Silva Ramos',
      cpf: '123456789',
      endereco: 'Rua das Palmeiras, 100',
      telefone: '(11) 99999-9999',
      cep: '31210990'
    };


    novaConta.nome = novaConta.nome.toUpperCase();
    novaConta.endereco = novaConta.endereco.toUpperCase();

    console.log('JSON enviado:', novaConta); // <-- Aqui você vê o que está indo para a API

    // this.contaService.criarConta(this.novaConta).subscribe({
    this.contaService.criarConta(novaConta).subscribe({
      next: () => {
        alert('Conta criada com sucesso!');

        // Resetar o formulário
        this.novaConta = {
          nome: '',
          cpf: '',
          endereco: '',
          telefone: '',
          cep: ''
        };

        this.contaCriada.emit();

      },
      error: (err) => {
        console.log(novaConta);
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

criarConta(contaForm: any) {
  if (contaForm.invalid) return;

  this.novaConta.nome = this.novaConta.nome.toUpperCase();
  this.novaConta.endereco = this.novaConta.endereco.toUpperCase();

  this.contaService.criarConta(this.novaConta).subscribe({
    next: () => {
      alert('Conta criada com sucesso!');
      this.novaConta = { nome: '', cpf: '', endereco: '', telefone: '', cep: '' };
      this.modalAberto = false;
      this.contaCriada.emit();
    },
    error: (err) => {
      console.error('Erro ao criar conta', err);
      alert('Erro ao criar conta. Tente novamente.');
    }
  });
}


  }; // FIM

