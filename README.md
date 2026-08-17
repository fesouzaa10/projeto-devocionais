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

O progresso da leitura é salvo utilizando o **LocalStorage** do navegador.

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

Por exemplo:

```text
Segunda   ✅
Terça     ✅
Quarta    ✅
Quinta    ❌
Sexta     ✅