import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'wordUpper'
})
export class WordUpperPipe implements PipeTransform {

  // transform(value: string, wordPart: string): string {
  //   return value.replace (new RegExp('[А-яа-я]*' + wordPart + '[а-я]*', 'gi'), (match: string)=> {
  //     return match.toUpperCase()
  //   });
  // }

  // transform(value: string, wordPart1: string, wordPart2: string): any {
  //     let result = value;
  //     [wordPart1, wordPart2].forEach (item => {
  //       result = result.replace (new RegExp('[А-яа-я]*' + item + '[а-я]*', 'gi'), (match: string)=> {
  //     return match.toUpperCase()
  //   });
  // })
  // return result
  // }

    transform(value: string, wordPars: string[]): any {
      let result = value;
      wordPars.forEach (item => {
        result = result.replace (new RegExp('[А-яа-я]*' + item + '[а-я]*', 'gi'), (match: string)=> {
      return match.toUpperCase()
    });
  })
  return result
  }
}
