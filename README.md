# Minha grade IFPB

Montador de grade de horários para Engenharia de Computação do IFPB, campus Campina Grande.

**Site:** https://minha-grade-ifpb.netlify.app/

> Projeto de estudante, sem vínculo oficial com o IFPB. Confirme horários e pré-requisitos antes da matrícula.

## O que faz
- Lista as disciplinas por período, com turmas, professores, salas e horários de 2027.1.
- Monta a grade semanal e bloqueia a inclusão de turmas com choque de horário.
- Mostra a matriz curricular (2018), com pré-requisitos e disciplinas liberadas.
- Exporta a grade em PDF e Excel.
- Salva a seleção no próprio navegador (`localStorage`, chave `gradeEC`). Não há servidor nem cadastro.

## Como usar
1. Escolha o período e clique no nome da disciplina.
2. Clique em **Adicionar à grade** na turma desejada.
3. Exporte em PDF ou Excel.

## Estrutura
| Caminho | Conteúdo |
|---|---|
| `index.html` | Marcação da página |
| `css/estilo.css` | Visual, com tema claro e escuro |
| `dados/horarios.json` | Disciplinas, turmas e horários |
| `dados/matriz.json` | Matriz curricular e pré-requisitos |
| `js/main.js` | Inicialização e abas |
| `js/dados.js` | Carrega os JSON |
| `js/dom.js` | Atalhos de DOM |
| `js/regras.js` | Choque de horário, faixas, cores e busca de pré-requisitos |
| `js/persistencia.js` | Leitura e gravação da seleção |
| `js/exportar.js` | PDF e Excel |
| `js/ui/` | Telas da grade e da matriz |

Tecnologias: HTML, CSS e JavaScript (ES Modules), sem etapa de build. SheetJS, jsPDF, ícone e fontes vêm de CDN.

## Rodar localmente
```bash
python -m http.server 8000
```
Abra `http://localhost:8000`. Abrir o `index.html` direto por `file://` não funciona.

## Dados
Os horários vêm de [horarios.cge.ifpb.edu.br](https://horarios.cge.ifpb.edu.br/?modalidade=graduacao&curso=5), coletados em dezembro de 2026, e não se atualizam sozinhos. A cada semestre é preciso atualizar os JSON e os textos que citam 2027.1.

## Limitações conhecidas
- Não verifica pré-requisitos ao montar a grade.
- Optativas não têm pré-requisitos cadastrados.
- Turmas salvas que deixam de existir nos dados são descartadas.

## Como contribuir
1. Faça um fork do repositório.
2. Crie um branch: `git checkout -b minha-melhoria`.
3. Teste localmente e abra um Pull Request descrevendo a mudança.
