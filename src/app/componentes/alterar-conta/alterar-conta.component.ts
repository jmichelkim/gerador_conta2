import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgxMaskDirective } from 'ngx-mask';
import { CriarContaRequest } from '../../interfaces/criarContaRequest';
import { ContaService } from '../../services/conta.service';

@Component({
  selector: 'app-alterar-conta',
  standalone: true,
  imports: [CommonModule, FormsModule, NgxMaskDirective],
  templateUrl: './alterar-conta.component.html',
  styleUrls: ['./alterar-conta.component.css']
})
export class AlterarContaComponent {

  private contaService = inject(ContaService);

  @Input() conta!: CriarContaRequest; // Conta que será alterada
  @Output() contaAlterada = new EventEmitter<void>();

  modalAberto = false;
  mensagemSucesso: string | null = null;

  abrirModal() {
    this.modalAberto = true;
  }

  fecharModal() {
    this.modalAberto = false;
  }

  alterarConta(contaForm: any) {
  if (contaForm.invalid) return;

    // Transformações de texto
    this.conta.nome = this.conta.nome.toUpperCase();
    this.conta.endereco = this.conta.endereco.toUpperCase();

    // Chamada ao serviço
    this.contaService.alterarConta({ ...this.conta, id: (this.conta as any).id }).subscribe({
      next: () => {
        this.mensagemSucesso = `Conta alterada com sucesso para o cliente ${this.conta.nome} ✅`;

        // Limpa o formulário e fecha o modal
        this.modalAberto = false;
        this.contaAlterada.emit();  // Notifica o componente pai
        setTimeout(() => this.mensagemSucesso = null, 4000);
      },
      error: (err) => {
        console.error('Erro ao alterar conta', err);
        alert('Erro ao alterar conta. Tente novamente.');
      }
    });
  }


}
