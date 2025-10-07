import { Component } from '@angular/core';
import { Router } from '@angular/router';

interface ProdutoItem {
  id: number;
  nome: string;
  preco: number;
  descricao: string;
  emEstoque: boolean;
}

@Component({
  selector: 'app-produto',
  standalone: false,
  templateUrl: './produto.html',
  styleUrls: ['./produto.css']
})
export class Produto {
  constructor(private router: Router) {}

  produtos: ProdutoItem[] = [
    { id: 1, nome: 'Mouse Gamer',    preco: 89.9,  descricao: 'RGB, 7200 DPI',          emEstoque: true  },
    { id: 2, nome: 'Teclado Mecânico', preco: 289.9, descricao: 'Switch Red, ABNT2',     emEstoque: false },
    { id: 3, nome: 'Headset',        preco: 199.0, descricao: '7.1 Virtual, Leve',       emEstoque: true  },
    { id: 4, nome: 'Webcam',   preco: 149.5, descricao: 'Full HD, Autofoco',       emEstoque: true  }
  ];

  comprar(id: number): void {
    this.router.navigate(['/produto-detalhe', id]);
  }
}
