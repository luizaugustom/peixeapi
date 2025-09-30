export class Pescador {
  constructor(
    public readonly id: string,
    public readonly nome: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  static create(nome: string): Pescador {
    if (!nome || nome.trim().length === 0) {
      throw new Error('Nome do pescador é obrigatório');
    }

    return new Pescador(
      crypto.randomUUID(),
      nome.trim(),
      new Date(),
      new Date(),
    );
  }

  updateNome(novoNome: string): Pescador {
    if (!novoNome || novoNome.trim().length === 0) {
      throw new Error('Nome do pescador é obrigatório');
    }

    return new Pescador(
      this.id,
      novoNome.trim(),
      this.createdAt,
      new Date(),
    );
  }
}