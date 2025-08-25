import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { ListarContaComponent } from "./componentes/listar-conta/listar-conta.component";
import { CriarContaComponent } from "./componentes/criar-conta/criar-conta.component";
import { Conta } from './interfaces/conta';
import { ContaService } from './services/conta.service';
import { TelaPrincipalComponent } from './componentes/tela-principal/tela-principal.component';
import { TelaContaComponent } from './componentes/tela-conta/tela-conta.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    HttpClientModule,
    ListarContaComponent,
    CriarContaComponent,
    TelaPrincipalComponent,
    TelaContaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
 private contaService = inject(ContaService);

  title = 'gerador_conta2';

  // Aqui declaramos a propriedade contas que será passada para o componente filho
  contas: Conta[] = [];

  // Método para atualizar a lista de contas
  atualizarContas() {
    this.contaService.listarContas().subscribe({
      next: (dados) => this.contas = dados,
      error: (err) => console.error('Erro ao listar contas', err)
    });
  }
}
