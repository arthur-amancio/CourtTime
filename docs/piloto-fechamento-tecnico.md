# Fechamento técnico do piloto — evidências e pendências

## Revisões e verificações aprovadas

- [x] Candidata integrada #134: `37ffd215db26fc0b3bb9f45896727a13af7aa539`. CI #419 e Chromium descartável #89 passaram: [CI](https://github.com/arthur-amancio/CourtTime/actions/runs/50726256299), [Chromium](https://github.com/arthur-amancio/CourtTime/actions/runs/50726256266).
- [x] Compatibilidade de amostra #125: banca `c7e6c51b68d4f04781bf9daacb213ce1a9392f0e` e candidata `af8de3c17addca8b39aa1cf212c22fcfe1b2825b`; ensaio descartável passou em [run #2](https://github.com/arthur-amancio/CourtTime/actions/runs/50724084504). Escopo: uma reserva e dez participantes; não prova todas as migrações.
- [x] Recuperação de PDF local #130: teste sintético de cópia entre pastas passou em [run #1](https://github.com/arthur-amancio/CourtTime/actions/runs/50724491378). Não testa storage remoto.
- [x] Teste de lista vazia #136: ponta `f574d567a779f011aaf2711617cb1204fde615ee`, base #133 `cd7102635e10b474e421f427b2c9e7a29c015a9a`; CI #424 passou. O diff é somente teste MVC.
- [x] Plano de retorno #135: runbook documentado; não houve ensaio completo de rollback.

## Ainda depende de execução hospedada

- [ ] Verificar configuração, conectividade, backup e restauração dos serviços hospedados no ambiente de publicação; isso não foi exercitado pelos ensaios descartáveis.
- [ ] Confirmar recuperação de PDFs no storage remoto, caso usado. Só há evidência de cópia local sintética.
- [ ] Se houver atualização real, validar o procedimento de retorno e o efeito sobre gravações posteriores ao backup antes de executá-lo.

## Fora deste fechamento

- [ ] Revisão, aceite e decisões institucionais da Etec.

Estas evidências não constituem autorização de publicação nem declaração de prontidão de produção.
