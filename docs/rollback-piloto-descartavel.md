# Volta controlada do piloto CourtTime

Este roteiro descreve um ensaio em ambiente descartável. Não execute rollback em produção ou em banco hospedado. A candidata usada como referência é `37ffd215db26fc0b3bb9f45896727a13af7aa539`; a versão anterior de referência é `c7e6c51b68d4f04781bf9daacb213ce1a9392f0e`.

## Quando acionar

Interrompa o piloto se, após a atualização, o login ou uma jornada essencial do usuário falhar repetidamente, ou se uma reserva fictícia desaparecer ou apresentar participantes incorretos. Registre o erro, o horário e o SHA executado. Evite novas gravações durante a avaliação da volta.

## Procedimento no ensaio descartável

1. Confirme o commit implantado com `git rev-parse HEAD` e compare com o SHA candidato esperado. Registre também a revisão do artefato/JAR em execução.
2. Preserve o dump criado antes da atualização e anote o nome confirmado do banco de origem. Se for necessário recuperar o banco, restaure esse dump em um banco descartável novo e confirme `current_database()` antes de iniciar o app anterior.
3. Troque o artefato pelo JAR construído do SHA anterior. Verifique a revisão com `git rev-parse HEAD` no checkout de origem do JAR e registre o SHA junto ao resultado. Não inicie com `ddl-auto=create` ou `update` durante a volta. Use `validate` quando o schema restaurado for compatível.
4. Para o storage local, recupere a chave do PDF fictício do backup local para a pasta de storage restaurada e compare o SHA-256 dos arquivos. O teste #130 demonstrou cópia e leitura byte a byte entre pastas temporárias, não uma rotina de backup operacional.
5. Com a versão anterior e o banco descartável restaurado, valide `/login`, autentique com a conta fictícia do ensaio, abra a reserva fictícia selecionada e confira sua lista de participantes. Registre SHA do JAR, banco conectado e resultado. Termine eliminando os recursos descartáveis.

## Limites

Voltar só o JAR não reverte dados escritos depois do backup. Restaurar o dump pré-atualização descarta gravações posteriores no banco, então esse efeito deve ser aceito no ensaio. A validação do #125 cobriu uma reserva sintética e dez participantes num schema gerado pela candidata atual, não prova compatibilidade de todas as migrações.

O #130 validou cópia local de um PDF sintético. Não existe evidência de recuperação de objeto hospedado em S3/R2. Este roteiro não cobre armazenamento remoto nem recuperação de arquivos reais.

Evidências de referência: [PR #125 — compatibilidade banca/candidata](https://github.com/arthur-amancio/CourtTime/pull/125) e [PR #130 — PDF sintético no storage local](https://github.com/arthur-amancio/CourtTime/pull/130).
