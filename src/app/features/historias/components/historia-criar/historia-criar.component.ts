import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';

// PrimeNG Imports
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { FileUploadModule } from 'primeng/fileupload';
import { MessageModule } from 'primeng/message';
import { DividerModule } from 'primeng/divider';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ToastModule } from 'primeng/toast';

import { HistoriaService } from '../../../../core/services/historia.service';
import { CriarHistoriaDTO, SelectOption } from '../../../../shared/interfaces/historia.interface';

@Component({
  selector: 'app-historia-criar',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    CardModule,
    ButtonModule,
    InputTextModule,
    SelectModule,
    FileUploadModule,
    MessageModule,
    DividerModule,
    ProgressSpinnerModule,
    ToastModule
  ],
  templateUrl: './historia-criar.component.html',
  styleUrls: ['./historia-criar.component.scss']
})
export class HistoriaCriarComponent implements OnInit {
  historiaForm!: FormGroup;
  carregando = false;
  arquivoSelecionado: File | null = null;
  previewImagem: string | null = null;
  tagsProcessadas: string[] = [];

  faixasEtariasOpcoes: SelectOption[] = [
    { label: '3-5 anos', value: '3-5 anos' },
    { label: '4-7 anos', value: '4-7 anos' },
    { label: '5-9 anos', value: '5-9 anos' },
    { label: '6-10 anos', value: '6-10 anos' },
    { label: '8-12 anos', value: '8-12 anos' }
  ];

  constructor(
    private fb: FormBuilder,
    private historiaService: HistoriaService,
    private router: Router,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.inicializarFormulario();
  }

  private inicializarFormulario() {
    this.historiaForm = this.fb.group({
      slug: ['', [Validators.required, Validators.maxLength(191)]],
      titulo: ['', [Validators.required, Validators.maxLength(255)]],
      autor: ['', [Validators.required, Validators.maxLength(255)]],
      licao: ['', [Validators.required]],
      faixaEtaria: ['', [Validators.required]],
      descricao: ['', [Validators.required]],
      tagsInput: [''],
      tags: [[], [Validators.required, Validators.minLength(1)]],
      ativa: [true],
      paginas: this.fb.array([this.criarPaginaControl()])
    });

    // Auto-gerar slug baseado no título
    this.historiaForm.get('titulo')?.valueChanges.subscribe(titulo => {
      if (titulo) {
        const slug = this.gerarSlug(titulo);
        this.historiaForm.get('slug')?.setValue(slug);
      }
    });
  }

  private criarPaginaControl() {
    return this.fb.control('', [Validators.required, Validators.minLength(10)]);
  }

  get paginas() {
    return this.historiaForm.get('paginas') as FormArray;
  }

  adicionarPagina() {
    this.paginas.push(this.criarPaginaControl());
  }

  removerPagina(index: number) {
    if (this.paginas.length > 1) {
      this.paginas.removeAt(index);
    }
  }

  onFileSelect(event: any) {
    const file = event.files[0];
    if (file) {
      // Validar arquivo
      if (!this.validarArquivo(file)) {
        this.messageService.add({
          severity: 'error',
          summary: 'Arquivo Inválido',
          detail: 'Selecione uma imagem válida (JPEG, PNG, GIF, WebP) com no máximo 5MB'
        });
        return;
      }

      this.arquivoSelecionado = file;

      // Criar preview da imagem
      const reader = new FileReader();
      reader.onload = (e) => {
        this.previewImagem = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  private validarArquivo(arquivo: File): boolean {
    const tiposPermitidos = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    const tamanhoMaximo = 5 * 1024 * 1024; // 5MB

    return tiposPermitidos.includes(arquivo.type) && arquivo.size <= tamanhoMaximo;
  }

  private gerarSlug(titulo: string): string {
    return titulo
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Remove acentos
      .replace(/[^a-z0-9\s-]/g, '') // Remove caracteres especiais
      .replace(/\s+/g, '-') // Substitui espaços por hífens
      .replace(/-+/g, '-') // Remove hífens duplicados
      .trim();
  }

  processarTags(event: any) {
    const valor = event.target.value;
    if (valor && valor.trim()) {
      const novasTags = valor.split(',')
        .map((tag: string) => tag.trim())
        .filter((tag: string) => tag.length > 0 && !this.tagsProcessadas.includes(tag));
      
      this.tagsProcessadas = [...this.tagsProcessadas, ...novasTags];
      this.historiaForm.get('tags')?.setValue(this.tagsProcessadas);
      this.historiaForm.get('tagsInput')?.setValue('');
    }
  }

  removerTag(tagParaRemover: string) {
    this.tagsProcessadas = this.tagsProcessadas.filter(tag => tag !== tagParaRemover);
    this.historiaForm.get('tags')?.setValue(this.tagsProcessadas);
  }

  onSubmit() {
    if (this.historiaForm.valid && this.arquivoSelecionado) {
      this.carregando = true;

      const dadosHistoria: CriarHistoriaDTO = {
        ...this.historiaForm.value,
        paginas: this.paginas.value
      };

      this.historiaService.criarHistoria(dadosHistoria, this.arquivoSelecionado)
        .subscribe({
          next: (historia) => {
            this.messageService.add({
              severity: 'success',
              summary: 'Sucesso',
              detail: 'História criada com sucesso!'
            });
            
            // Redirecionar para a página da história criada
            setTimeout(() => {
              this.router.navigate(['/historias', historia.slug]);
            }, 2000);
          },
          error: (erro) => {
            console.error('Erro ao criar história:', erro);
            this.messageService.add({
              severity: 'error',
              summary: 'Erro',
              detail: 'Erro ao criar história. Tente novamente.'
            });
            this.carregando = false;
          }
        });
    } else {
      this.marcarCamposComoTocados();
      this.messageService.add({
        severity: 'warn',
        summary: 'Formulário Inválido',
        detail: 'Preencha todos os campos obrigatórios e selecione uma imagem'
      });
    }
  }

  private marcarCamposComoTocados() {
    Object.keys(this.historiaForm.controls).forEach(key => {
      const control = this.historiaForm.get(key);
      control?.markAsTouched();
      
      if (control instanceof FormArray) {
        control.controls.forEach(c => c.markAsTouched());
      }
    });
  }

  cancelar() {
    this.router.navigate(['/historias']);
  }

  // Getters para validação
  get slugInvalido() {
    const control = this.historiaForm.get('slug');
    return control?.invalid && control?.touched;
  }

  get tituloInvalido() {
    const control = this.historiaForm.get('titulo');
    return control?.invalid && control?.touched;
  }

  get autorInvalido() {
    const control = this.historiaForm.get('autor');
    return control?.invalid && control?.touched;
  }

  get licaoInvalida() {
    const control = this.historiaForm.get('licao');
    return control?.invalid && control?.touched;
  }

  get faixaEtariaInvalida() {
    const control = this.historiaForm.get('faixaEtaria');
    return control?.invalid && control?.touched;
  }

  get descricaoInvalida() {
    const control = this.historiaForm.get('descricao');
    return control?.invalid && control?.touched;
  }

  get tagsInvalidas() {
    const control = this.historiaForm.get('tags');
    return control?.invalid && control?.touched;
  }

  paginaInvalida(index: number) {
    const control = this.paginas.at(index);
    return control?.invalid && control?.touched;
  }
}
