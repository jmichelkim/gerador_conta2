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
  private apiUrl = 'http://localhost:8080/contas'; // coloque a URL real da sua API

  // Lista todas as contas
  listarContas(): Observable<Conta[]> {
  //  return this.http.get<Conta[]>(this.apiUrl);
    return this.http.get<Conta[]>(`${this.apiUrl}?ts=${new Date().getTime()}`);
  }

  // Cria uma nova conta
  criarConta(novaConta: CriarContaRequest) {
    return this.http.post(`${this.apiUrl}`, novaConta, {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  // Deleta uma conta pelo ID
  excluirConta(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // Encerra uma conta pelo ID
  encerrarConta(id: number): Observable<any> {
  return this.http.patch(`${this.apiUrl}/${id}`, {}); // Ajuste conforme sua API
}


}
