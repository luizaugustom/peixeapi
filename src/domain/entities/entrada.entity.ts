export class Entrada {
  constructor(
    public readonly id: string,
    public readonly pescadorId: string,
    public readonly mercadoriaId: string,
    public readonly quantidade: number,
    public readonly dataEntrada: Date,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  static create(
    pescadorId: string,
    mercadoriaId: string,
    quantidade: number,
    dataEntrada: Date,
  ): Entrada {
    if (!pescadorId || pescadorId.trim().length === 0) {
      throw new Error('ID do pescador é obrigatório');
    }

    if (!mercadoriaId || mercadoriaId.trim().length === 0) {
      throw new Error('ID da mercadoria é obrigatório');
    }

    if (!quantidade || quantidade <= 0) {
      throw new Error('Quantidade deve ser maior que zero');
    }

    if (!dataEntrada) {
      throw new Error('Data da entrada é obrigatória');
    }

    if (dataEntrada > new Date()) {
      throw new Error('Data da entrada não pode ser no futuro');
    }

    return new Entrada(
      crypto.randomUUID(),
      pescadorId.trim(),
      mercadoriaId.trim(),
      quantidade,
      dataEntrada,
      new Date(),
      new Date(),
    );
  }

  update(
    pescadorId: string,
    mercadoriaId: string,
    quantidade: number,
    dataEntrada: Date,
  ): Entrada {
    if (!pescadorId || pescadorId.trim().length === 0) {
      throw new Error('ID do pescador é obrigatório');
    }

    if (!mercadoriaId || mercadoriaId.trim().length === 0) {
      throw new Error('ID da mercadoria é obrigatório');
    }

    if (!quantidade || quantidade <= 0) {
      throw new Error('Quantidade deve ser maior que zero');
    }

    if (!dataEntrada) {
      throw new Error('Data da entrada é obrigatória');
    }

    if (dataEntrada > new Date()) {
      throw new Error('Data da entrada não pode ser no futuro');
    }

    return new Entrada(
      this.id,
      pescadorId.trim(),
      mercadoriaId.trim(),
      quantidade,
      dataEntrada,
      this.createdAt,
      new Date(),
    );
  }
}