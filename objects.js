const myLibrary = [];

function Book(title, author, pages, read) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages; 
  this.read = read;
  this.info = function() {
    let readStatus = 'unclear';
      if (this.read == 1) {
        readStatus = 'read'
      } else if (this.read == 0) {
        readStatus = 'not read'
      }; 
    return `"${this.title}" by ${this.author}, ${this.pages} pages, ${readStatus}`
  };
}

function addBookToLibrary(title, author, pages, read) {
  const book = new Book(title, author,pages, read);
  myLibrary.push(book);
}

addBookToLibrary('Harry Potter', 'J. K. Rowling', 666,0);
addBookToLibrary('The Bible', 'Some old men', 999999,0);
addBookToLibrary('The Hobbit', 'J. R. R. Tolkien', 777,1);
addBookToLibrary('Die Zwerge', 'Markus Heitz', 222,1);
addBookToLibrary('Book 1', 'Author 1', 111,0);
addBookToLibrary('Book 2', 'Author 2', 111,0);
addBookToLibrary('Book 3', 'Author 3', 11,0);
addBookToLibrary('Book with very very very long and complicated title that toally fits in a card', 'Author 1', '111',0);
addBookToLibrary('Book 4', 'Author 1', 111,1);
addBookToLibrary('Book 4', 'Author 1', 111,1);

console.log(myLibrary);

for (const book of myLibrary) {
  console.log(book.info());
}