/**
 * Entidade que representa um animal do jogo do bicho
 * Princípio SRP (Single Responsibility): apenas dados do domínio
 */
export class Animal {
  constructor(
    public readonly numero: number,
    public readonly nome: string,
    public readonly dezenas: string[],
    public readonly significadosPositivos: string[],
    public readonly significadosNegativos: string[]
  ) {}

  hasPositiveMeanings(): boolean {
    return this.significadosPositivos.length > 0;
  }

  hasNegativeMeanings(): boolean {
    return this.significadosNegativos.length > 0;
  }

  getAllMeanings(): string[] {
    return [...this.significadosPositivos, ...this.significadosNegativos];
  }

  toString(): string {
    return `${this.nome} (${this.numero}) - Dezenas: ${this.dezenas.join(', ')}`;
  }
}
