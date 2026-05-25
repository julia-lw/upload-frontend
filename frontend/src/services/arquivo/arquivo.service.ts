import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

export interface SolicitacaoArquivo {
  filename: string;
  size: number;
  criado: string;
}

export interface RespostaListagem {
  total: number;
  files: SolicitacaoArquivo[];
}

@Injectable({
  providedIn: 'root'
})
export class ArquivoService {
  private apiUrlUpload = 'http://localhost:3000/arquivos';
  private apiUrlListar = 'http://localhost:3000/arquivo'; 

  constructor(private http: HttpClient) {}

  listar(): Observable<RespostaListagem> {
    return this.http.get<RespostaListagem>(this.apiUrlListar).pipe(
      catchError(this.tratarErro)
    );
  }

  upload(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post(`${this.apiUrlUpload}/upload`, formData).pipe(
      catchError(this.tratarErro)
    );
  }

  deletar(filename: string): Observable<any> {
    return this.http.delete(`${this.apiUrlUpload}/${filename}`).pipe(
      catchError(this.tratarErro)
    );
  }

  private tratarErro(error: HttpErrorResponse) {
    let mensagemErro = 'Ocorreu um erro inesperado.';
    if (error.error && error.error.mensagem) {
      mensagemErro = error.error.mensagem;
    }
    return throwError(() => new Error(mensagemErro));
  }
}