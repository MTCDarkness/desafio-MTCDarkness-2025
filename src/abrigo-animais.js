class AbrigoAnimais {

  encontraPessoas(brinquedo1, brinquedo2, ordemDosAnimais) {
    const animais = {
      Rex: { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      Mimi: { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      Fofo: { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      Zero: { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      Bola: { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      Bebe: { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      Loco: { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };

    const listaBrinquedos1 = brinquedo1.split(',').map(b => b.trim());
    const listaBrinquedos2 = brinquedo2.split(',').map(b => b.trim());
    const listaAnimais = ordemDosAnimais.split(',').map(a => a.trim());

    if (new Set(listaBrinquedos1).size !== listaBrinquedos1.length || 
        new Set(listaBrinquedos2).size !== listaBrinquedos2.length) {
      return { erro: 'Brinquedo inválido' };
    }

    if (new Set(listaAnimais).size !== listaAnimais.length) {
      return { erro: 'Animal inválido' };
    }

    for (const nome of listaAnimais) {
      if (!animais[nome]) return { erro: 'Animal inválido' };
    }

    const podeAdotar = (listaPessoa, listaAnimal, ignorarOrdem = false) => {
      if (ignorarOrdem) return listaAnimal.every(b => listaPessoa.includes(b));
      let indice = 0;
      for (const brinquedo of listaPessoa) {
        if (brinquedo === listaAnimal[indice]) indice++;
        if (indice === listaAnimal.length) return true;
      }
      return false;
    };

    let qtdAdotados1 = 0;
    let qtdAdotados2 = 0;
    const resultadoFinal = [];

    for (const nome of listaAnimais) {
      const animal = animais[nome];
      const pessoa1Pode = podeAdotar(listaBrinquedos1, animal.brinquedos);
      const pessoa2Pode = podeAdotar(listaBrinquedos2, animal.brinquedos);

      if (nome === 'Loco') {
        if (qtdAdotados1 > 0 && qtdAdotados1 < 3 && podeAdotar(listaBrinquedos1, animal.brinquedos, true)) {
          resultadoFinal.push(`${nome} - pessoa 1`);
          qtdAdotados1++;
          continue;
        }
        if (qtdAdotados2 > 0 && qtdAdotados2 < 3 && podeAdotar(listaBrinquedos2, animal.brinquedos, true)) {
          resultadoFinal.push(`${nome} - pessoa 2`);
          qtdAdotados2++;
          continue;
        }
        resultadoFinal.push(`${nome} - abrigo`);
        continue;
      }

      if (animal.tipo === 'gato' && pessoa1Pode && pessoa2Pode) {
        resultadoFinal.push(`${nome} - abrigo`);
      } else if (pessoa1Pode && qtdAdotados1 < 3) {
        resultadoFinal.push(`${nome} - pessoa 1`);
        qtdAdotados1++;
      } else if (pessoa2Pode && qtdAdotados2 < 3) {
        resultadoFinal.push(`${nome} - pessoa 2`);
        qtdAdotados2++;
      } else {
        resultadoFinal.push(`${nome} - abrigo`);
      }
    }

    return { lista: resultadoFinal.sort() };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
