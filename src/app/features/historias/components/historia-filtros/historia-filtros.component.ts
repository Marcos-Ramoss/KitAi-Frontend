import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { MultiSelectModule } from 'primeng/multiselect';
import { ButtonModule } from 'primeng/button';
import { HistoriaService } from '../../../../core/services/historia.service';
import { BuscarHistoriasDTO } from '../../../../shared/interfaces/historia.interface';

interface SelectOption {
  label: string;
  value: string;
}

/**
 * Componente para filtros de busca de histórias
 */
@Component({
  selector: 'app-historia-filtros',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CardModule,
    InputTextModule,
    SelectModule,
    MultiSelectModule,
    ButtonModule
  ],
  templateUrl: './historia-filtros.component.html',
  styleUrls: ['./historia-filtros.component.scss']
})
export class HistoriaFiltrosComponent implements OnInit {
  @Output() filtrosAlterados = new EventEmitter<BuscarHistoriasDTO>();
  
  termoBusca = '';
  faixaEtariaSelecionada = '';
  tagsSelecionadas: string[] = [];
  ordenacaoSelecionada = 'data_criacao';
  direcaoSelecionada = 'desc';
  
  faixasEtariasOptions: SelectOption[] = [];
  tagsOptions: SelectOption[] = [];
  
  readonly ordenacaoOptions: SelectOption[] = [
    { label: 'Data de Criação', value: 'data_criacao' },
    { label: 'Título', value: 'titulo' },
    { label: 'Autor', value: 'autor' }
  ];
  
  readonly direcaoOptions: SelectOption[] = [
    { label: 'Mais Recente', value: 'desc' },
    { label: 'Mais Antigo', value: 'asc' }
  ];

  constructor(private historiaService: HistoriaService) {}

  ngOnInit(): void {
    this.carregarMetadados();
  }

  /**
   * Carrega metadados (tags e faixas etárias disponíveis)
   */
  carregarMetadados(): void {
    this.historiaService.buscarMetadados()
      .subscribe({
        next: (metadados) => {
          this.faixasEtariasOptions = metadados.faixasEtariasDisponiveis.map(faixa => ({
            label: faixa,
            value: faixa
          }));
          
          this.tagsOptions = metadados.tagsDisponiveis.map(tag => ({
            label: tag,
            value: tag
          }));
        },
        error: (erro) => {
          console.error('Erro ao carregar metadados:', erro);
        }
      });
  }

  /**
   * Aplica os filtros selecionados
   */
  aplicarFiltros(): void {
    const filtros: BuscarHistoriasDTO = {
      termoBusca: this.termoBusca.trim() || undefined,
      faixaEtaria: this.faixaEtariaSelecionada || undefined,
      tags: this.tagsSelecionadas.length > 0 ? this.tagsSelecionadas : undefined,
      ordenacao: this.ordenacaoSelecionada as any,
      direcao: this.direcaoSelecionada as any
    };
    
    this.filtrosAlterados.emit(filtros);
  }

  /**
   * Limpa todos os filtros
   */
  limparFiltros(): void {
    this.termoBusca = '';
    this.faixaEtariaSelecionada = '';
    this.tagsSelecionadas = [];
    this.ordenacaoSelecionada = 'data_criacao';
    this.direcaoSelecionada = 'desc';
    this.aplicarFiltros();
  }

  /**
   * Aplica filtros quando Enter é pressionado no campo de busca
   */
  onEnterPressed(): void {
    this.aplicarFiltros();
  }
}
