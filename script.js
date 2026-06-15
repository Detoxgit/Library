
const lib=[];
const new_book=document.querySelector(".new");
const dialog=document.querySelector("dialog");
const add_button=document.querySelector(".add");
const form=document.querySelector(".form-container");
const library=document.querySelector(".library");


//dialog box
new_book.addEventListener('click',()=>{
    dialog.showModal();
});

add_button.addEventListener('click',()=>{
    dialog.close();
});

//form
form.addEventListener('submit',(event)=>{
    event.preventDefault();
    const name=document.getElementById("name").value.toUpperCase();
    const author=document.getElementById("author").value.toUpperCase();
    const pages=document.getElementById("pages").value.toUpperCase();
    const status=document.getElementById("status").value.toUpperCase();
    const book_id=addBookToLibrary(name,author,pages,status);
    create_entry(book_id);
    event.target.reset();

})

//to create the book
function Book(id,name,author,pages,status){
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.id=id;
    this.name=name;
    this.author=author;
    this.pages=pages;
    this.status=status;
}

function addBookToLibrary(name,author,pages,status){
    let id=crypto.randomUUID();
    const book1=new Book(id,name,author,pages,status);
    lib.push(book1);
    return id;
}

//create entry on the DOM
function create_entry(id){
    const idx=getid(id);
    const container=document.createElement("div");
    container.classList.add("card");
    const name=document.createElement("p");
    name.innerText=`${lib[idx].name}`;
    const author=document.createElement("p");
    author.innerText=`${lib[idx].author}`;
    const pages=document.createElement("p");
    pages.innerText=`${lib[idx].pages}`;
    const status=document.createElement("p");
    status.innerText=`${lib[idx].status}`;
    const remove=document.createElement("button");
    remove.classList.add("remove");
    remove.textContent="Remove";
    remove.addEventListener('click',()=>{
        const idx=getid(id);
        container.remove();
        lib.splice(idx,1);
    });
    const change_status=document.createElement("button");
    change_status.classList.add("status");
    change_status.textContent="Change Status";
    change_status.addEventListener('click',()=>{
        
        if(status.innerText=="READ"){
            status.innerText="NOT READ";
            lib[idx].status="NOT READ";
        }
        else{
            status.innerText="READ";
            lib[idx].status="READ";
        }
    });
    container.append(
        name,
        author,
        pages,
        status,
        remove,
        change_status
    );

    library.appendChild(container);

}

function getid(id){
    return lib.findIndex(book=> book.id===id);
}
