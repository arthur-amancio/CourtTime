# Amostra de restauração do schema CourtTime

O workflow `Amostra de restauração do schema CourtTime` cria um PostgreSQL 16
efêmero no runner GitHub Actions. Inicia o CourtTime com
`spring.jpa.hibernate.ddl-auto=create` em `courttime_demo`, marca a quadra
inicializada pela aplicação como fictícia e reutiliza
`scripts/popular-demo.sql` para semear dados sintéticos. Depois faz `pg_dump` e
restaura em `courttime_restore_demo`.

O verificador confirma os nomes dos dois bancos e compara, antes/depois, uma
reserva `[DEMO]` que tenha dez participantes com `RM-DEMO-`. A comparação cobre
ID, data e a lista ordenada de nomes da reserva escolhida. O script remove os
dois bancos e o dump temporário no encerramento; o serviço inteiro também é
descartado pelo runner.

Esta é uma amostra do schema real gerado pelas entidades JPA do CourtTime, não
uma validação integral de todas as tabelas/relações ou de uma migração de
produção. PDFs e arquivos do storage externo não são testados. A fixture demo
contém outras linhas fictícias, mas a asserção de restauração é restrita a uma
reserva com sua lista de participantes.

Para validar migrações completas numa etapa posterior, o menor teste adicional
é criar o banco de origem com uma versão anterior do JAR/schema, semear a mesma
fixture sintética, restaurar o dump no destino e iniciar o JAR novo com
`ddl-auto=validate`; então repetir a consulta da reserva e participantes. Isso
precisa usar um par de versões conhecido e um runner isolado; não se deve usar
Neon, Render, dados reais ou o schema inicial de demonstração como substituto.
