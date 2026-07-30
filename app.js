let books = [];

let editIndex = -1;


// load Data

let data = localStorage.getItem("books");

if(data){

    books = JSON.parse(data);

}


// DOM selection

const bookForm = document.getElementById("bookForm");

const title = document.getElementById("title");

const author = document.getElementById("author");

const publicationYear = document.getElementById("publicationYear");

const ISBN = document.getElementById("ISBN");

const category = document.getElementById("category");

const Availability = document.getElementById("availability");

const bookList = document.getElementById("bookList");

const search = document.getElementById("search");



// CREATE + UPDATE

bookForm.addEventListener("submit", function(e){

    e.preventDefault();


    let bookTitle = title.value;

    let bookAuthor = author.value;

    let bookPublicationYear = publicationYear.value;

    let bookCategory = category.value;

    let bookISBN = ISBN.value;

    let bookAvailability = Availability.value;



    // validation

    if(bookTitle == "" || bookAuthor == "" || bookPublicationYear == "" || bookCategory == "" || bookISBN == "" || bookAvailability == ""){

        alert("please fill all fields");
        return;

    }


    if(bookPublicationYear < 0){

        alert("invalid year");
        return;

    }



    let book = {

        title: bookTitle,

        author: bookAuthor,

        publicationYear: bookPublicationYear,

        category: bookCategory,

        ISBN: bookISBN,

        Availability: bookAvailability

    };



    if(editIndex == -1){


        // CREATE

        books.push(book);


    }

    else{


        // UPDATE

        books[editIndex] = book;

        editIndex = -1;


    }



    saveBooks();

    showBook();

    bookForm.reset();



});






// data save


function saveBooks(){

    localStorage.setItem("books",JSON.stringify(books));

}







// READ + SEARCH


function showBook(){


    bookList.innerHTML = "";


    let searchValue = search.value.toLowerCase();



    for(let i=0; i<books.length; i++){


        let book = books[i];


        if(book.title.toLowerCase().includes(searchValue)){



            bookList.innerHTML += `

            <tr>

            <td>${book.title}</td>

            <td>${book.author}</td>

            <td>${book.publicationYear}</td>

            <td>${book.category}</td>

            <td>${book.ISBN}</td>

            <td>${book.Availability}</td>


            <td>

            <button onclick="editBook(${i})">
            Edit
            </button>


            <button onclick="deleteBook(${i})">
            Delete
            </button>


            </td>


            </tr>

            `;


        }


    }


}






// update

function editBook(index){


    let book = books[index];


    title.value = book.title;

    author.value = book.author;

    publicationYear.value = book.publicationYear;

    category.value = book.category;

    ISBN.value = book.ISBN;

    Availability.value = book.Availability;


    editIndex = index;


}







// delete

function deleteBook(index){


    books.splice(index,1);


    saveBooks();

    showBook();


}







// search

search.addEventListener("input",function(){

    showBook();

});






// date appear

showBook();

// DARK MODE

const darkBtn = document.getElementById("darkBtn");


darkBtn.addEventListener("click",function(){

    document.body.classList.toggle("dark");


    if(document.body.classList.contains("dark")){

        darkBtn.innerHTML = "☀️ Light Mode";

    }

    else{

        darkBtn.innerHTML = "🌙 Dark Mode";

    }


});