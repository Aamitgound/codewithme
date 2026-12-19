
class Book:
    def __init__(self, title, author, isbn):
        self.title = title
        self.author = author
        self.isbn = isbn
        self.available = True

    def borrow(self):
        if self.available:
            self.available = False
            print(f"the book '{self.title}' has been borrowed.")
        else:
            print(f"the book '{self.title} is currently unavailable.")

    def return_book(self):
        if not self.available:
            self.available = True
            print(f"The book '{self.title}' has been returned.")
        else:
            print(f"The book '{self.title}' was not borrowed.")

    def chek_availability(self):
        return self.available
    

class User:
    def __init__(self, name, user_id):
        self.name = name
        self.user_id = user_id
        self.borrowed_books = []

    def borrow_book(self, book):
        if book.chek_availability():
            book.borrow()
            self.borrowed_books.append(book)
        else:
            print(f"{self.name} could not borrow '{book.title}' because it's unavailable.")

    def return_book(self, book):
        if book in self.borrowed_books:
            book.return_book()
            self.borrowed_books.remove(book)
        else:
            print(f"{self.name} has been borrowed '{book.title}'.")


class Library:
    def __init__(self):
        self.books = []
        self.users = []

    def add_book(self, book):
        self.books.append(book)
        print(f"Book '{book.title}' is added to the library.")

    def remove_book(self, book):
        if book in self.books:
            self.books.remove(book)
            print(f"Book '{book.title}' is removed from the library.")
        else:
            print(f"Book '{book.title}' is not found in the library.")

    def list_books(self):
        print("\nbooks availble in the library:")
        for book in self.books:
            availability = "Abailable" if book.chek_availability() else "Not available"
            print(f"- {book.title}' by {book.author} ({availability})")

    def register_user(self, user):
        self.users.append(user)
        print(f"User '{user.name}' has been registered.")

# -------Test the functionality------

# create library instance
Library = Library()

# Add books to the library
book1 = Book("To kill a Mockingbird", "Harper lee", 12345)
book2 = Book("1984", "George Orwell", 11223)
book3 = Book("The Catcher in the Rye", "J.D. Salinger", 21341)

Library.add_book(book1)
Library.add_book(book2)
Library.add_book(book3)

# Register a user
user1 = User("suhail", 1)
Library.register_user(user1)

# List books
Library.list_books()

# User borrows a book
user1.borrow_book(book1)
Library.list_books()

# User return a book
user1.return_book(book1)
Library.list_books()

# Remove a book
Library.remove_book(book2)
Library.list_books()