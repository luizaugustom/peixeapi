import { Pescador } from '../pescador.entity';

describe('Pescador Entity', () => {
  describe('create', () => {
    it('should create a valid pescador', () => {
      const pescador = Pescador.create('João Pescador');
      
      expect(pescador.nome).toBe('João Pescador');
      expect(pescador.id).toBeDefined();
      expect(pescador.createdAt).toBeInstanceOf(Date);
      expect(pescador.updatedAt).toBeInstanceOf(Date);
    });

    it('should trim whitespace from name', () => {
      const pescador = Pescador.create('  João Pescador  ');
      
      expect(pescador.nome).toBe('João Pescador');
    });

    it('should throw error for empty name', () => {
      expect(() => Pescador.create('')).toThrow('Nome do pescador é obrigatório');
      expect(() => Pescador.create('   ')).toThrow('Nome do pescador é obrigatório');
    });

    it('should throw error for null/undefined name', () => {
      expect(() => Pescador.create(null as any)).toThrow('Nome do pescador é obrigatório');
      expect(() => Pescador.create(undefined as any)).toThrow('Nome do pescador é obrigatório');
    });
  });

  describe('updateNome', () => {
    it('should update pescador name', () => {
      const pescador = Pescador.create('João');
      const updatedPescador = pescador.updateNome('João Silva');
      
      expect(updatedPescador.nome).toBe('João Silva');
      expect(updatedPescador.id).toBe(pescador.id);
      expect(updatedPescador.createdAt).toBe(pescador.createdAt);
      expect(updatedPescador.updatedAt).not.toBe(pescador.updatedAt);
    });

    it('should throw error for empty name on update', () => {
      const pescador = Pescador.create('João');
      
      expect(() => pescador.updateNome('')).toThrow('Nome do pescador é obrigatório');
    });
  });
});