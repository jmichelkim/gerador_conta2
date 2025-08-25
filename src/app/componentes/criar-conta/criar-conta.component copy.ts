// import { CommonModule } from '@angular/common';
// import { Component, EventEmitter, inject, Output } from '@angular/core';
// import { CriarContaRequest } from '../../interfaces/criarContaRequest';
// import { ContaService } from '../../services/conta.service';
// import { FormsModule } from '@angular/forms';

// @Component({
//   selector: 'app-criar-conta',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './criar-conta.component.html',
//   styleUrl: './criar-conta.component.css'
// })
// export class CriarContaComponent {
//   private contaService = inject(ContaService);

//   @Output() contaCriada = new EventEmitter<void>();

//   criarConta() {
//     const novaConta: CriarContaRequest  = {
//     nome: 'Jorge Kim',
//     cpf: 123456789,
//     endereco: 'Rua das Palmeiras, 100',
//     telefone: '(11) 99999-9999',
//     cep: '31210990'
//   };

//    this.contaService.criarConta(novaConta).subscribe({
//       next: () => {
//         console.log('Conta criada');
//         this.contaCriada.emit(); // Notifica o pai
//       },
//       error: (err) => console.error('Erro ao criar conta', err)
//     });

// }
// }
