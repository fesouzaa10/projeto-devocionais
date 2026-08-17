# 📖 Meu Devocional

Aplicação web para acompanhamento da leitura bíblica e criação de um hábito diário de leitura.

O projeto foi desenvolvido utilizando apenas **HTML, CSS e JavaScript puro**, sem frameworks ou bibliotecas externas.

A aplicação permite selecionar qualquer livro da Bíblia, visualizar seus capítulos, marcar capítulos como lidos e acompanhar uma sequência diária de leitura.

---

## ✨ Funcionalidades

### 📚 Livros da Bíblia

A aplicação possui os **66 livros da Bíblia**, divididos entre:

- Antigo Testamento
- Novo Testamento

O usuário pode selecionar um livro através do menu superior.

Ao selecionar um livro, todos os seus capítulos são carregados automaticamente.

---

### ✅ Controle de capítulos

Cada capítulo é apresentado como um cartão interativo.

O usuário pode:

- Marcar um capítulo como lido;
- Desmarcar um capítulo;
- Visualizar quais capítulos já foram concluídos;
- Acompanhar o progresso do livro atual.

Os capítulos lidos recebem uma indicação visual diferente dos capítulos ainda não concluídos.

---

### 💾 Salvamento automático

A aplicação utiliza o **LocalStorage** do navegador para salvar o progresso da leitura.

Isso significa que não é necessário criar uma conta ou utilizar um banco de dados.

Por exemplo:

1. O usuário marca Gênesis 1 como lido;
2. O navegador salva essa informação;
3. A página é fechada;
4. Ao abrir novamente, Gênesis 1 continua marcado.

Os dados ficam armazenados localmente no navegador.

---

### 🔥 Sequência diária

A aplicação possui um sistema de **streak**, ou sequência de leitura.

Sempre que um capítulo é marcado como lido, a data do dia é registrada.

A aplicação utiliza essas datas para calcular quantos dias consecutivos o usuário realizou alguma leitura.

Exemplo:

| Dia | Leitura |
|---|---|
| Segunda | ✅ |
| Terça | ✅ |
| Quarta | ✅ |
| Quinta | ❌ |
| Sexta | ✅ |

Nesse caso, a sequência atual será de:

**🔥 1 dia**

A sequência considera o período consecutivo mais recente.

---

### 📊 Progresso de leitura

A interface apresenta diferentes indicadores de progresso:

- Total de capítulos lidos;
- Porcentagem do livro atual;
- Quantidade de capítulos concluídos;
- Sequência atual;
- Status da leitura do dia.

Exemplo:

```text
Gênesis

████████████░░░░░░░░ 60%

30 / 50 capítulos
```

---

### 📖 Devocional do dia

A aplicação também possui uma área dedicada ao devocional diário.

Ela apresenta:

- Data atual;
- Título do devocional;
- Versículo;
- Referência bíblica;
- Pequena reflexão;
- Dica para a leitura.

Essa área pode ser facilmente expandida futuramente para utilizar devocionais diferentes a cada dia.

---

# 🎨 Interface

A interface foi projetada com foco em:

- Minimalismo;
- Legibilidade;
- Facilidade de navegação;
- Responsividade;
- Poucas distrações;
- Cores sóbrias;
- Experiência agradável durante a leitura.

A aplicação utiliza uma paleta baseada em tons de:

- Verde;
- Branco;
- Cinza;
- Dourado.

A interface também possui adaptações para dispositivos móveis.

---

# 📱 Responsividade

O projeto foi desenvolvido para funcionar em diferentes tamanhos de tela.

### Desktop

A interface apresenta:

```text
┌─────────────────────────────────────────────┐
│ Logo     Livro       Streak     Capítulos  │
├─────────────────────────────────────────────┤
│                                             │
│              Hero / Progresso               │
│                                             │
├─────────────────────────────────────────────┤
│ Resumo                                      │
├───────────────────────────┬─────────────────┤
│                           │                 │
│     Capítulos             │   Devocional   │
│                           │                 │
│                           │                 │
└───────────────────────────┴─────────────────┘
```

### Celular

Em telas menores, os elementos são reorganizados verticalmente para facilitar o uso:

```text
┌─────────────────────┐
│ Logo      Livro     │
├─────────────────────┤
│                     │
│       Hero          │
│                     │
├─────────────────────┤
│      Resumo         │
├─────────────────────┤
│                     │
│     Capítulos       │
│                     │
├─────────────────────┤
│                     │
│     Devocional      │
│                     │
└─────────────────────┘
```

---

# 🗂️ Estrutura do projeto

O projeto possui uma estrutura simples:

```text
meu-devocional/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## 📄 `index.html`

Responsável pela estrutura da aplicação.

Contém:

- Cabeçalho;
- Logo;
- Seletor de livros;
- Indicadores de progresso;
- Área de capítulos;
- Área do devocional;
- Rodapé.

O JavaScript manipula os elementos HTML para atualizar as informações dinamicamente.

---

## 🎨 `style.css`

Responsável por toda a aparência da aplicação.

Contém:

- Layout;
- Cores;
- Tipografia;
- Cards;
- Botões;
- Barra de progresso;
- Responsividade;
- Animações;
- Estados dos capítulos.

Também utiliza `media queries` para adaptar a interface para celulares e tablets.

---

## ⚙️ `script.js`

Contém toda a lógica da aplicação.

As principais responsabilidades são:

- Cadastro dos livros;
- Seleção do livro;
- Criação dos capítulos;
- Marcação de capítulos;
- Desmarcação de capítulos;
- Salvamento no LocalStorage;
- Recuperação do progresso;
- Cálculo do streak;
- Atualização das estatísticas;
- Atualização da barra de progresso.

---

# 🧠 Como funciona o armazenamento

O projeto utiliza:

```javascript
localStorage
```

Uma chave chamada:

```text
meu-devocional-progress
```

é utilizada para armazenar o progresso.

Os capítulos são identificados através de uma chave formada pelo livro e capítulo.

Por exemplo:

```text
genesis:1
genesis:2
genesis:3
```

Quando um capítulo é marcado, a data da leitura é armazenada:

```json
{
    "genesis:1": "2026-08-17",
    "genesis:2": "2026-08-17",
    "genesis:3": "2026-08-18"
}
```

Isso permite que a aplicação saiba:

1. Quais capítulos foram lidos;
2. Quando eles foram lidos;
3. Como calcular a sequência diária.

---

# 🔥 Como o Streak funciona

O sistema verifica as datas armazenadas no progresso.

Imagine:

```text
2026-08-14
2026-08-15
2026-08-16
2026-08-17
```

Como as datas são consecutivas, a sequência é:

```text
🔥 4 dias
```

Caso o usuário não tenha realizado uma leitura hoje, a aplicação verifica se houve leitura ontem.

Isso evita que o streak seja imediatamente perdido ao abrir a aplicação no começo de um novo dia.

---

# 🚀 Como executar

Não é necessário instalar nenhuma dependência.

Basta baixar ou clonar o projeto:

```bash
git clone <URL_DO_REPOSITORIO>
```

Entrar na pasta:

```bash
cd meu-devocional
```

E abrir:

```text
index.html
```

no navegador.

Também é possível utilizar extensões como **Live Server** no VS Code para executar o projeto localmente.

---

# 🛠️ Tecnologias utilizadas

O projeto utiliza somente tecnologias nativas da web:

| Tecnologia | Utilização |
|---|---|
| HTML5 | Estrutura da aplicação |
| CSS3 | Estilização e responsividade |
| JavaScript | Lógica e interatividade |
| LocalStorage | Persistência dos dados |

Não são utilizados:

- React;
- Vue;
- Angular;
- Bootstrap;
- Tailwind;
- Node.js;
- Banco de dados.

---

# 🔮 Possíveis melhorias

O projeto pode ser expandido futuramente com diversas funcionalidades.

## 👤 Sistema de usuários

Adicionar:

- Cadastro;
- Login;
- Perfil;
- Sincronização entre dispositivos.

---

## ☁️ Banco de dados

Substituir o LocalStorage por um backend utilizando, por exemplo:

```text
Frontend
   ↓
API
   ↓
Banco de dados
```

Isso permitiria salvar o progresso na nuvem.

---

## 📅 Calendário

Adicionar um calendário mostrando os dias em que o usuário realizou leituras:

```text
Agosto 2026

D  S  T  Q  Q  S  S
         1  2  3  4
5  6  7  8  9 10 11
12 13 14 15 16 17 18
19 20 21 22 23 24 25
26 27 28 29 30 31
```

Os dias de leitura poderiam receber uma indicação visual.

---

## 🎯 Metas

Permitir que o usuário defina objetivos como:

```text
☑ Ler 3 capítulos por dia
☑ Ler o Novo Testamento
☑ Ler a Bíblia inteira em 1 ano
```

---

## 📖 Texto bíblico

Uma futura versão poderia permitir abrir o conteúdo do capítulo diretamente na aplicação.

Por exemplo:

```text
Gênesis 1

1 No princípio criou Deus os céus e a terra.

2 E a terra era sem forma e vazia...
```

---

## 📝 Anotações

Adicionar um espaço para o usuário escrever suas próprias reflexões:

```text
O que aprendi hoje?

_________________________________

_________________________________

_________________________________
```

---

## ❤️ Favoritos

Permitir salvar:

- Versículos favoritos;
- Capítulos favoritos;
- Devocionais favoritos.

---

# 📌 Objetivo do projeto

O objetivo do **Meu Devocional** é criar uma experiência simples para ajudar o usuário a desenvolver o hábito de leitura bíblica.

A ideia principal é:

> **Um capítulo por vez. Um dia por vez.**

A aplicação busca transformar a leitura bíblica em um hábito constante, oferecendo uma interface simples para acompanhar o progresso sem adicionar complexidade desnecessária.

---

# 📄 Licença

Este projeto pode ser utilizado livremente para fins de estudo, aprendizado e desenvolvimento pessoal.

Sinta-se à vontade para modificar o código e adicionar novas funcionalidades.

---

# 👨‍💻 Autor

Projeto desenvolvido como uma aplicação web de estudos utilizando:

**HTML + CSS + JavaScript**