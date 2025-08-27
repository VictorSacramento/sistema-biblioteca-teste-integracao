const bibliotecaService = require('./biblioteca.service');

test('Listar livros inicialmente vazio', () => {
    const livros = bibliotecaService.listarLivros();
    expect(livros).toEqual([]);
});
    

test('Adicionar livro com todos os campos preenchidos', () => {
    const livro = bibliotecaService.criarLivro('1984', 'George Orwell', 1949, 'Ficção');
    expect(livro.titulo).toBe('1984');
    expect(livro.autor).toBe('George Orwell');
    expect(livro.anoPublicacao).toBe(1949);
    expect(livro.categoria).toBe('Ficção');
});

test('Adicionar livro sem categoria', () => {
    const livro = bibliotecaService.criarLivro('O Pequeno Príncipe', 'Antoine de Saint-Exupéry', 1943);
    expect(livro.titulo).toBe('O Pequeno Príncipe');
    expect(livro.autor).toBe('Antoine de Saint-Exupéry');
    expect(livro.anoPublicacao).toBe(1943);
    expect(livro.categoria).toBe('GERAL'); 
});

test('Adicionar livro sem título', () => {
    const resposta = bibliotecaService.criarLivro('', 'Autor Desconhecido', 2020, 'Mistério');
    expect(resposta).toBe("Erro: Nome é obrigatório!");
});

test('Adicionar livro sem autor', () => {
    const resposta = bibliotecaService.criarLivro('Livro Sem Autor', '', 2020, 'Mistério');
    expect(resposta).toBe("Erro: Autor é obrigatório!");
});

test('Adicionar livro sem ano de publicação', () => {
    const resposta = bibliotecaService.criarLivro('Livro Sem Ano', 'Autor Desconhecido', null, 'Mistério');
    expect(resposta).toBe("Erro: Ano de publicação é obrigatório!");
});

test('Buscar livro por título', () => {
    bibliotecaService.criarLivro('Dom Quixote', 'Miguel de Cervantes', 1605, 'Clássico');
    const livro = bibliotecaService.buscarLivroPorNome('Dom Quixote');
    expect(livro.titulo).toBe('Dom Quixote');
    expect(livro.autor).toBe('Miguel de Cervantes');
    expect(livro.anoPublicacao).toBe(1605);
    expect(livro.categoria).toBe('Clássico');
});

test('Buscar livro sem título', () => {
    const livro = bibliotecaService.buscarLivroPorNome('');
    expect(livro).toBe("Erro: Título é obrigatório para busca"); 
});

test('Buscar livro por categoria', () => {
    bibliotecaService.criarLivro('Aventuras na Selva', 'Explorador X', 2021, 'Aventura');
    const livro = bibliotecaService.buscarLivroPorCategoria('Aventura');
    expect(livro.titulo).toBe('Aventuras na Selva');
    expect(livro.autor).toBe('Explorador X');
    expect(livro.anoPublicacao).toBe(2021);
    expect(livro.categoria).toBe('Aventura');
});

