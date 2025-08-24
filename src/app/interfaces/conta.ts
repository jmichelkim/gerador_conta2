export interface Agencia {
  id: number;
  numeroAgencia: number;
  nomeAgencia: string;
  ufAgencia: string;
}

export interface Cliente {
  id: number;
  nomeCliente: string;
  cpfCliente: number;
  endereco: string;
  telefone: string;
  cep: string;
}

export interface Conta {
  id: number;
  numeroConta: number;
  agencia: Agencia;
  cliente: Cliente;
  dataAbertura: string;      // pode ser string ou Date
  dataEncerramento: string | null;
  ative: boolean;
}
