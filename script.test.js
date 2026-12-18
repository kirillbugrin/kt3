const test = require('node:test');
const assert = require('node:assert');
const { Book, EBook } = require('./script.js');

test('Book: конструктор сохраняет название и автора', () => {
    const book = new Book('Мастер и Маргарита', 'Булгаков');
    assert.strictEqual(book.title, 'Мастер и Маргарита');
    assert.strictEqual(book.author, 'Булгаков');
});

test('Book: getInfo() возвращает информацию о книге', () => {
    const book = new Book('1984', 'Оруэлл');
    assert.strictEqual(book.getInfo(), '1984 — Оруэлл');
});

test('Book: changeTitle() меняет название', () => {
    const book = new Book('Старое', 'Автор');
    book.changeTitle('Новое');
    assert.strictEqual(book.title, 'Новое');
});

test('EBook: наследуется от Book', () => {
    const ebook = new EBook('Книга', 'Автор', 'pdf');
    assert.ok(ebook instanceof Book);
    assert.strictEqual(ebook.getInfo(), 'Книга — Автор');
});

test('EBook: сохраняет формат', () => {
    const ebook = new EBook('Книга', 'Автор', 'epub');
    assert.strictEqual(ebook.format, 'epub');
});

test('EBook: getFileName() возвращает название с форматом', () => {
    const ebook = new EBook('Книга', 'Автор', 'pdf');
    assert.strictEqual(ebook.getFileName(), 'Книга.pdf');
});

test('EBook: changeTitle() влияет на имя файла', () => {
    const ebook = new EBook('Старое', 'Автор', 'fb2');
    ebook.changeTitle('Новое');
    assert.strictEqual(ebook.getFileName(), 'Новое.fb2');
});
