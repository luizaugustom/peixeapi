export enum TipoMercadoria {
  ENTRADA = 'ENTRADA',
  SAIDA = 'SAIDA',
}

export class Mercadoria {
  constructor(
    public readonly id: string,
    public readonly nome: string,
    public readonly valor: number,
    public readonly tipo: TipoMercadoria,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  static create(nome: string, valor: number, tipo: TipoMercadoria): Mercadoria {
    if (!nome || nome.trim().length === 0) {
      throw new Error('Nome da mercadoria é obrigatório');
    }

    if (valor === undefined || valor === null) {
      throw new Error('Valor da mercadoria é obrigatório');
    }

    if (tipo === TipoMercadoria.ENTRADA && valor < 0) {
      throw new Error('Mercadoria de entrada deve ter valor positivo');
    }

    if (tipo === TipoMercadoria.SAIDA && valor > 0) {
      throw new Error('Mercadoria de saída deve ter valor negativo');
    }

    return new Mercadoria(
      crypto.randomUUID(),
      nome.trim(),
      valor,
      tipo,
      new Date(),
      new Date(),
    );
  }

  update(nome: string, valor: number, tipo: TipoMercadoria): Mercadoria {
    if (!nome || nome.trim().length === 0) {
      throw new Error('Nome da mercadoria é obrigatório');
    }

    if (valor === undefined || valor === null) {
      throw new Error('Valor da mercadoria é obrigatório');
    }

    if (tipo === TipoMercadoria.ENTRADA && valor < 0) {
      throw new Error('Mercadoria de entrada deve ter valor positivo');
    }

    if (tipo === TipoMercadoria.SAIDA && valor > 0) {
      throw new Error('Mercadoria de saída deve ter valor negativo');
    }

    return new Mercadoria(
      this.id,
      nome.trim(),
      valor,
      tipo,
      this.createdAt,
      new Date(),
    );
  }
}