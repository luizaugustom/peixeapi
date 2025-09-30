export class Admin {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly password: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  static create(email: string, hashedPassword: string): Admin {
    return new Admin(
      crypto.randomUUID(),
      email,
      hashedPassword,
      new Date(),
      new Date(),
    );
  }

  updatePassword(newHashedPassword: string): Admin {
    return new Admin(
      this.id,
      this.email,
      newHashedPassword,
      this.createdAt,
      new Date(),
    );
  }
}