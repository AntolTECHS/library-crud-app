**LIBRARY MANAGEMENT SYSTEM- Members & Books CRUD**

A minimal Library Management System backend built with Node.js and MySQL, managing Members and Books with full CRUD operations.

**TABLE OF CONTENTS**

Project Overview

Technologies

Database Schema

Installation

Running the Project

API Endpoints

Testing

**PROJECT OVERVIEW**

This project allows you to:

Add, view, update, and delete members.

Add, view, update, and delete books.

Store all data in a MySQL database with proper constraints.

**TECHNOLOGIES**

Node.js (Express) – backend server

MySQL – relational database

body-parser – for JSON parsing

Postman / curl – for testing API

**DATABASE SCHEMA**

Database: LibraryDB

**Members Table**
Column	    Type	        Constraints
member_id	INT	            PRIMARY KEY, AUTO_INCREMENT
name	    VARCHAR(100)	NOT NULL
email	    VARCHAR(100)	UNIQUE, NOT NULL
join_date	DATE	        NOT NULL

**Books Table**
Column	        Type	          Constraints
book_id	        INT	PRIMARY KEY,  AUTO_INCREMENT
title	        VARCHAR(200)	  NOT NULL
author	        VARCHAR(100)	  NOT NULL
isbn	        VARCHAR(20)	      UNIQUE, NOT NULL
published_year	YEAR


**INSTALLATION**

**Clone the repository:**

git clone https://github.com/your-username/library-crud.git
cd library-crud


**Install dependencies:**

npm install


**Create the MySQL database and tables:**

CREATE DATABASE LibraryDB;
USE LibraryDB;

CREATE TABLE Members (
    member_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    join_date DATE NOT NULL
);

CREATE TABLE Books (
    book_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    author VARCHAR(100) NOT NULL,
    isbn VARCHAR(20) UNIQUE NOT NULL,
    published_year YEAR
);


**Configure MySQL connection in index.js:**

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'YourNewPassword',   // <-- your MySQL password
    database: 'LibraryDB'
});


**Running the Project**

Start the server:

node index.js


Server will run at:

http://localhost:3000


**API Endpoints**
**Members**
Method	URL	           Body (JSON)	             Description
GET	    /members	   -	                     List all members
POST	/members	   name, email, join_date	 Add a new member
PUT	    /members/:id   name, email, join_date	 Update an existing member
DELETE	/members/:id   -	                     Delete a member

**Books**
Method	   URL	       Body (JSON)	                          Description
GET	       /books	   -	                                  List all books
POST	   /books	   title, author, isbn, published_year	  Add a new book
PUT	       /books/:id  title, author, isbn, published_year	  Update an existing book
DELETE	   /books/:id	-	                                  Delete a book


**Testing**

Use Postman or curl.

*Example POST Requests*

*Add Member:*

POST http://localhost:3000/members
Body:
{
  "name": "Alice",
  "email": "alice@example.com",
  "join_date": "2025-09-21"
}


*Add Book:*

POST http://localhost:3000/books
Body:
{
  "title": "1984",
  "author": "George Orwell",
  "isbn": "1234567890",
  "published_year": 1949
}

*Example GET Requests*

List Members: GET http://localhost:3000/members

List Books: GET http://localhost:3000/books

**Notes**

Always use unique emails for members and unique ISBNs for books to avoid duplicate entry errors.

Make sure the server is running while testing endpoints.