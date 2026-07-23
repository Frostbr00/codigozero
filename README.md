# codigozero

Curso gratuito, 100% em português, de **Desenvolvimento Web Front-end** — feito inteiramente com **HTML5, CSS3 e JavaScript puro (Vanilla JS)**, sem frameworks, bibliotecas externas ou Node.js.

🔗 **Site publicado:** https://frostbr00.github.io/codigozero/

## Objetivo

Ensinar, do absoluto zero, como criar e publicar sites usando apenas as três tecnologias fundamentais da web: HTML, CSS e JavaScript. O curso é voltado para pessoas que nunca programaram e é escrito como se fosse uma aula presencial: explicações simples, exemplos comentados e um projeto prático real ao final.

Ao completar as 10 aulas, você será capaz de:

- Entender como front-end, back-end e full stack se relacionam.
- Configurar o Visual Studio Code como ambiente de desenvolvimento.
- Estruturar páginas com HTML semântico e acessível.
- Estilizar e tornar qualquer layout responsivo com CSS (Flexbox e Grid).
- Adicionar interatividade com JavaScript puro (DOM, eventos, manipulação de elementos).
- Construir um projeto prático completo (um blog).
- Versionar código com Git e publicar gratuitamente no GitHub Pages.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript (Vanilla, sem frameworks ou bibliotecas)
- Git
- GitHub
- GitHub Pages

Nenhuma dependência externa é usada (sem Bootstrap, React, Vue, Angular, Tailwind, jQuery, build tools ou Node.js).

## Estrutura de pastas

```text
codigozero/
├── index.html              # Página inicial do curso (Aula 1)
├── README.md
├── LICENSE
├── pages/                   # Demais aulas do curso (Aulas 2 a 10)
│   ├── o-que-e-frontend.html
│   ├── vscode.html
│   ├── html.html
│   ├── css.html
│   ├── javascript.html
│   ├── projeto-pratico.html
│   ├── git-github.html
│   ├── github-pages.html
│   └── exercicios.html
├── css/
│   └── style.css            # Estilos e tema (claro/escuro) do site do curso
├── js/
│   ├── main.js               # Menu, modo escuro, progresso, busca, voltar ao topo
│   └── search-data.js        # Índice de busca das aulas
├── images/                  # Diagramas SVG usados nas aulas
├── assets/                  # Recursos gerais do projeto
└── favicon/
    └── favicon.svg
```

## Como executar localmente

Por ser um site 100% estático, não há instalação de dependências nem build. Basta abrir os arquivos no navegador.

**Opção 1 — abrir direto**

Dê duplo clique em `index.html`. Alguns recursos (como caminhos relativos) funcionam melhor com um servidor local, então a opção 2 é recomendada.

**Opção 2 — com o Live Server (recomendado, veja a Aula 3)**

1. Abra a pasta do projeto no [Visual Studio Code](https://code.visualstudio.com/).
2. Instale a extensão **Live Server**.
3. Clique com o botão direito em `index.html` → **Open with Live Server**.
4. O site abre automaticamente em algo como `http://127.0.0.1:5500`.

**Opção 3 — com o XAMPP**

Coloque a pasta `codigozero` dentro de `htdocs` e acesse `http://localhost/codigozero/` no navegador.

## Como editar

1. Abra a pasta do projeto no Visual Studio Code.
2. Edite os arquivos `.html` (conteúdo), `css/style.css` (estilos) ou `js/main.js` / `js/search-data.js` (comportamento).
3. Todas as páginas de aula compartilham a mesma estrutura de cabeçalho, menu e rodapé — ao criar uma nova página, copie a estrutura de uma página existente (por exemplo `pages/o-que-e-frontend.html`) para manter a consistência.
4. Salve e recarregue o navegador (ou deixe o Live Server recarregar automaticamente).

## Como publicar no GitHub

```bash
# Dentro da pasta do projeto
git init
git add .
git commit -m "Primeiro commit"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/codigozero.git
git push -u origin main
```

Veja a **Aula 8 — Git e GitHub** do próprio curso para uma explicação completa de cada comando.

## Como ativar o GitHub Pages

1. No GitHub, acesse o repositório e vá em **Settings**.
2. No menu lateral, clique em **Pages**.
3. Em **Branch**, selecione `main` e a pasta `/ (root)`.
4. Clique em **Save**.
5. Aguarde 1 a 2 minutos e acesse o link gerado, no formato `https://SEU-USUARIO.github.io/codigozero/`.

Veja a **Aula 9 — GitHub Pages** do curso para mais detalhes, incluindo domínio personalizado e correção de erros comuns.

## Como contribuir

Contribuições são bem-vindas!

1. Faça um fork deste repositório.
2. Crie uma branch para sua alteração: `git checkout -b minha-melhoria`.
3. Faça suas alterações mantendo o padrão de código já usado no projeto (HTML semântico, classes já existentes em `style.css`, JavaScript comentado, sem frameworks).
4. Envie um Pull Request explicando o que foi alterado e por quê.

Sugestões de contribuição: correções de texto, novos exercícios, melhorias de acessibilidade, correções de bugs no JavaScript.

## Licença

Este projeto está licenciado sob a licença MIT — veja o arquivo [LICENSE](LICENSE) para mais detalhes. Isso significa que você pode usar, copiar, modificar e distribuir este material livremente, inclusive para fins comerciais, desde que mantenha o aviso de copyright original.

## Créditos

Criado como um curso 100% original e gratuito para a comunidade de desenvolvimento web em português.

## Perguntas frequentes (FAQ)

**Preciso saber programar para começar?**
Não. O curso foi feito para quem nunca programou.

**Preciso instalar algum programa?**
Só o Visual Studio Code (gratuito) — veja a Aula 3. Não é necessário instalar Node.js, compiladores ou frameworks.

**O curso é realmente gratuito?**
Sim, 100% gratuito e de código aberto, sob licença MIT.

**Consigo fazer o curso sem internet?**
Sim. Depois de baixar o repositório, todas as aulas funcionam localmente, sem precisar de conexão (exceto para acessar o GitHub em si).

**Em que ordem devo seguir as aulas?**
Na ordem do menu: Início → O que é Front-end → VS Code → HTML → CSS → JavaScript → Projeto Prático → Git e GitHub → GitHub Pages → Exercícios e Desafios.

**Meu progresso fica salvo?**
Sim, o site salva localmente (no seu navegador, via `localStorage`) quais aulas você já visitou, e mostra isso na barra de progresso da página inicial. Se limpar os dados do navegador, o progresso é reiniciado.

## Solução para erros comuns

| Problema | Causa provável | Solução |
|---|---|---|
| Página em branco ou erro 404 no GitHub Pages | O arquivo principal não se chama `index.html` ou não está na raiz do repositório | Confirme que existe um `index.html` na raiz e que o GitHub Pages está configurado para a branch `main` |
| CSS ou JavaScript não carregam | Caminhos relativos incorretos (ex.: faltando `../` dentro da pasta `pages/`) | Confira se os `<link>` e `<script>` usam os caminhos corretos relativos ao arquivo atual |
| Site não atualiza depois do `git push` | Cache do navegador ou o GitHub Pages ainda processando a atualização | Aguarde 1 a 2 minutos e force um recarregamento (Ctrl+F5) |
| Link entre páginas quebrado só no site publicado | GitHub Pages é case-sensitive (diferencia maiúsculas de minúsculas), diferente do Windows | Use sempre nomes de arquivo em minúsculas e confira a grafia exata nos links |
| Modo escuro ou busca não funcionam | JavaScript bloqueado ou arquivo `js/main.js` não carregado | Verifique se as tags `<script src="js/main.js">` e `<script src="js/search-data.js">` estão presentes antes do fechamento de `</body>` |
