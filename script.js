// ==========================
// TEXT EDITOR FUNCTIONS
// ==========================

function makeBold() {
    document.execCommand("bold");
}

function makeItalic() {
    document.execCommand("italic");
}

function makeUnderline() {
    document.execCommand("underline");
}

function makeH1() {
    document.execCommand("formatBlock", false, "h1");
}

function makeH2() {
    document.execCommand("formatBlock", false, "h2");
}

// ==========================
// BLOG SYSTEM
// ==========================

function publishPost() {

    let title = document.getElementById("title").value;
    let content = document.getElementById("content").innerText;

    if (title === "" || content === "") {
        alert("Please fill all fields");
        return;
    }

    let blogs =
        JSON.parse(localStorage.getItem("blogs")) || [];

    blogs.push({
        title: title,
        content: content
    });

    localStorage.setItem(
        "blogs",
        JSON.stringify(blogs)
    );

    loadBlogs();

    document.getElementById("title").value = "";
    document.getElementById("content").innerHTML = "";
}

function loadBlogs() {

    let blogs =
        JSON.parse(localStorage.getItem("blogs")) || [];

    let blogContainer =
        document.getElementById("blogContainer");

    if (!blogContainer) return;

    blogContainer.innerHTML = "";

    document.getElementById("count").innerText =
        blogs.length;

    blogs.forEach(function(blog, index) {

        blogContainer.innerHTML += `
        <div class="blog-card">

            <h3>${blog.title}</h3>

            <p>${blog.content}</p>

            <button onclick="editBlog(${index})">
                Edit
            </button>

            <button onclick="deleteBlog(${index})">
                Delete
            </button>

            <hr>

        </div>
        `;

    });

}

function editBlog(index) {
    alert("Edit button clicked");
}

function editBlog(index) {

    let blogs =
        JSON.parse(localStorage.getItem("blogs")) || [];

    let newTitle =
        prompt("Edit Title", blogs[index].title);

    let newContent =
        prompt("Edit Content", blogs[index].content);

    if (newTitle !== null && newContent !== null) {

        blogs[index].title = newTitle;
        blogs[index].content = newContent;

        localStorage.setItem(
            "blogs",
            JSON.stringify(blogs)
        );

        loadBlogs();
    }
}

function deleteBlog(index) {
    alert("Delete button clicked");
}

function deleteBlog(index) {

    let blogs =
        JSON.parse(localStorage.getItem("blogs")) || [];

    blogs.splice(index, 1);

    localStorage.setItem(
        "blogs",
        JSON.stringify(blogs)
    );

    loadBlogs();
}

function searchBlogs() {

    let search =
        document.getElementById("searchInput")
        .value
        .toLowerCase();

    let blogs =
        JSON.parse(localStorage.getItem("blogs")) || [];

    let blogContainer =
        document.getElementById("blogContainer");

    blogContainer.innerHTML = "";

    blogs.forEach(function (blog) {

        if (
            blog.title.toLowerCase().includes(search) ||
            blog.content.toLowerCase().includes(search)
        ) {

            blogContainer.innerHTML += `
            <div class="blog-card">
                <h3>${blog.title}</h3>
                <p>${blog.content}</p>
                <hr>
            </div>
            `;
        }
    });
}

// ==========================
// LOGIN / USER
// ==========================

window.onload = function () {

    let user =
    localStorage.getItem("currentUser");

    let username =
    document.getElementById("username");

    if(username && user){
        username.innerText =
        "Welcome, " + user;
    }

    loadBlogs();
};

function logout() {

    localStorage.removeItem(
        "loggedInUser"
    );

    window.location.href =
        "login.html";
}



 function login() {

    let email =
    document.getElementById("loginEmail").value;

    let password =
    document.getElementById("loginPassword").value;

    fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email,
            password: password
        })
    })
    .then(res => res.json())
    .then(data => {

        if(data.success){
            window.location.href = "blog.html";
        }else{
            alert(data.message);
        }

    });

}

function signup() {
    console.log("Signup button clicked")

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (name === "" || email === "" || password === "") {
        alert("Please fill all fields");
        return;
    }

    let users =
    JSON.parse(localStorage.getItem("users")) || [];

    users.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    fetch("http://localhost:3000/signup", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        name: name,
        email: email,
        password: password
    })
})
.then(res => res.json())
.then(data => {
    console.log(data);
})
.catch(err => {
    alert("Backend Connected");
    console.log(data);
});

    // Save logged-in user
    localStorage.setItem(
        "currentUser",
        name
    );

    alert("Signup Successful!");

    window.location.href = "blog.html";

    
}

window.onload = function () {

    let user = localStorage.getItem("currentUser");

    let username = document.getElementById("username");

    if (username && user) {
        username.innerText = "Welcome, " + user;
    }

    if (typeof loadBlogs === "function") {
        loadBlogs();
    }
};