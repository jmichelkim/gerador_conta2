import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Conta } from '../interfaces/conta';
// import { CriarContaRequest } from '../interfaces/criarConta';
// Update the path below if the file exists elsewhere, for example:
import { CriarContaRequest } from '../interfaces/criarContaRequest';

@Injectable({
  providedIn: 'root'
})
export class ContaService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/contas'; // coloque a URL real da sua

   // Usuário e senha fixos (PODEMOS MELHORAR COM LOGIN)
  private username = 'admin';
  private password = '123456';

    private getAuthHeaders(): HttpHeaders {
    const auth = btoa(`${this.username}:${this.password}`);
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Basic ${auth}`
    });
  }

  // Lista todas as contas
  listarContas(): Observable<Conta[]> {
  //  return this.http.get<Conta[]>(this.apiUrl);
    return this.http.get<Conta[]>(`${this.apiUrl}?ts=${new Date().getTime()}`, {
      headers: this.getAuthHeaders()
    });
  }

  // Cria uma nova conta
  criarConta(novaConta: CriarContaRequest) {
    return this.http.post(`${this.apiUrl}`, novaConta, {
      headers: this.getAuthHeaders(),
      responseType: 'text' as 'json'
    });
  }

  // Deleta uma conta pelo ID
  excluirConta(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, {
    headers: this.getAuthHeaders(),
    responseType: 'text'
  }); // Ajuste conforme sua API

  }

  // Encerra uma conta pelo ID
  encerrarConta(id: number) {
  return this.http.patch(`${this.apiUrl}/${id}`, {}, {
    headers: this.getAuthHeaders(),
    responseType: 'text' as 'json'
  }); // Ajuste conforme sua API
}

  // Atualiza uma conta existente pelo CPF (ou outro identificador)
  alterarConta(conta: CriarContaRequest & { id: number }) {
    return this.http.put(`${this.apiUrl}/${conta.id}`, conta, {  // ajuste se usar outro ID
      headers: this.getAuthHeaders(),
      responseType: 'text' as 'json'
    });
  }


}
