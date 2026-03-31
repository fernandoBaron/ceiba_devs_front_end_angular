import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'fundNameFormat',
  standalone: true
})
export class FundNameFormatPipe implements PipeTransform {
  private readonly uppercaseWords = new Set([
    'FPV',
    'FIC',
    'BTG',
    'COP',
    'ETF',
    'USD',
    'UVR',
    'IPC',
    'FDO'
  ]);

  transform(value: string | null | undefined): string {
    if (!value?.trim()) {
      return '';
    }
    return value
      .trim()
      .replaceAll('_', ' ')
      .replace(/\s+/g, ' ')
      .split(' ')
      .map((word) => this.formatWord(word))
      .join(' ');
  }

  private formatWord(word: string): string {
    const normalizedWord = word.trim();
    const upperWord = normalizedWord.toUpperCase();

    if (this.uppercaseWords.has(upperWord)) {
      return upperWord;
    }
    const lowerWord = normalizedWord.toLowerCase();
    return lowerWord.charAt(0).toUpperCase() + lowerWord.slice(1);
  }
}