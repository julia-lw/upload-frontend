import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArquivoService, SolicitacaoArquivo } from './services/arquivo/arquivo.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  arquivos: SolicitacaoArquivo[] = [];
  totalArquivos = 0;
  
  mensagemSucesso = '';
  mensagemErro = '';
  carregando = false;

  constructor(private arquivoService: ArquivoService) {}

  ngOnInit(): void {
    this.carregarArquivos();
  }

  carregarArquivos(): void {
    this.arquivoService.listar().subscribe({
      next: (dados) => {
        this.arquivos = dados.files;
        this.totalArquivos = dados.total;
      },
      error: (err) => this.mostrarErro(err.message)
    });
  }

  aoSelecionarArquivo(event: any): void {
    const arquivoSelecionado: File = event.target.files[0];
    if (arquivoSelecionado) {
      this.fazerUpload(arquivoSelecionado);
    }
  }

  fazerUpload(arquivo: File): void {
    this.limparMensagens();
    this.carregando = true;

    this.arquivoService.upload(arquivo).subscribe({
      next: (res) => {
        this.mensagemSucesso = res.message || 'Arquivo enviado com sucesso!';
        this.carregarArquivos();
        this.carregando = false;
      },
      error: (err) => {
        this.mostrarErro(err.message);
        this.carregando = false;
      }
    });
  }

  deletarArquivo(filename: string): void {
    this.limparMensagens();
    if (confirm(`Tem certeza que deseja deletar o arquivo ${filename}?`)) {
      this.arquivoService.deletar(filename).subscribe({
        next: (res) => {
          this.mensagemSucesso = res.mensagem || 'Arquivo removido com sucesso!';
          this.carregarArquivos();
        },
        error: (err) => this.mostrarErro(err.message)
      });
    }
  }

  formatarBytes(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  private mostrarErro(mensagem: string): void {
    this.mensagemErro = mensagem;
  }

  private limparMensagens(): void {
    this.mensagemSucesso = '';
    this.mensagemErro = '';
  }
}