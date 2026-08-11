# Encontro Método Vértice · demonstração

Painel do encontro presencial: vendas de ingresso, upgrades, tráfego, credenciamento e vendas online.

**[▶ Abrir a demonstração](https://victorhugo-alves.github.io/emv-case/)** ·
**[Ler o caso](https://victorhugo-alves.github.io/casos/emv.html)**

> **Dados 100% fictícios.** Nenhum número, nome, marca, turma ou meta corresponde a
> operação real. Marca, produtos e níveis foram inventados para esta demonstração.
> Na versão oficial, tudo que aparece aqui tem dado real e funcional por trás.

## O que é isto

É o **mesmo front de produção**, com os mesmos componentes e as mesmas contas. O que
muda é de onde vêm os números: um interceptador substitui `window.fetch` e responde
as chamadas de API com dado gerado em tempo de execução.

Três peças em [`demo/`](demo/):

- **formas** — a estrutura de cada resposta da API (só chaves e tipos, nenhum valor)
- **gerador** — produz valor plausível a partir do nome do campo: `spend` vira
  dinheiro, `ctr` vira taxa, `data` vira ISO, `nome` vira pessoa inventada
- **passe de coerência** — recalcula as métricas derivadas a partir das grandezas de
  base, senão sai CTR de 118% e taxa de ingresso de 276%

A autenticação também é neutralizada: o painel real consulta uma sessão e redireciona
para o login. Aqui devolvemos um visitante fixo, então **nenhuma credencial existe no
pacote**.

### Por que gerar em vez de anonimizar

Anonimizar um recorte real é peneira: escapa um e-mail num campo livre, um telefone
dentro de uma observação. Gerando do zero não existe origem. As metas exibidas também
são inventadas, porque alvo de operação é informação de negócio.

## Publicação

Deploy por **GitHub Actions** (`.github/workflows/deploy.yml`), a cada push na `main`.

## Autoria

Arquitetura, integrações, regras de métrica, metas e operação minhas. Código gerado
com IA sob minha especificação, revisão e validação.

---

**Victor Hugo** · Analista de dados ·
[portfólio](https://victorhugo-alves.github.io/)
