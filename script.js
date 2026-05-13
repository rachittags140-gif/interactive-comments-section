const commentsContainer = document.getElementById("comments-container");
const commentInput = document.getElementById("comment-input");
const sendBtn = document.getElementById("send-btn");

let comments = JSON.parse(localStorage.getItem("comments")) || [
  {
    id:1,
    username:"amyrobson",
    time:"1 month ago",
    text:"Impressive! Though it seems the drag feature could be improved.",
    score:12,
    replies:[]
  },
  {
    id:2,
    username:"maxblagun",
    time:"2 weeks ago",
    text:"Woah, your project looks awesome!",
    score:5,
    replies:[]
  }
];

function saveComments(){
  localStorage.setItem("comments", JSON.stringify(comments));
}

function renderComments(){

  commentsContainer.innerHTML = "";

  comments.forEach(comment => {

    const commentDiv = createComment(comment);
    commentsContainer.appendChild(commentDiv);

    comment.replies.forEach(reply => {

      const replyDiv = createComment(reply, true, comment.id);
      commentsContainer.appendChild(replyDiv);

    });

  });

}

function createComment(comment, isReply = false, parentId = null){

  const div = document.createElement("div");

  div.classList.add("comment");

  if(isReply){
    div.classList.add("reply");
  }

  div.innerHTML = `
  
    <div class="score-box">

      <button class="score-btn plus">+</button>

      <span>${comment.score}</span>

      <button class="score-btn minus">-</button>

    </div>

    <div class="content">

      <div class="header">

        <img src="https://i.pravatar.cc/40" alt="user">

        <span class="username">${comment.username}</span>

        <span class="time">${comment.time}</span>

      </div>

      <p class="text">${comment.text}</p>

      <div class="actions">

        <button class="reply-btn">Reply</button>

        <button class="edit-btn">Edit</button>

        <button class="delete-btn">Delete</button>

      </div>

    </div>

  `;

  const plusBtn = div.querySelector(".plus");
  const minusBtn = div.querySelector(".minus");
  const replyBtn = div.querySelector(".reply-btn");
  const editBtn = div.querySelector(".edit-btn");
  const deleteBtn = div.querySelector(".delete-btn");

  plusBtn.addEventListener("click", () => {

    comment.score++;

    saveComments();

    renderComments();

  });

  minusBtn.addEventListener("click", () => {

    comment.score--;

    saveComments();

    renderComments();

  });

  editBtn.addEventListener("click", () => {

    const newText = prompt("Edit comment", comment.text);

    if(newText !== null){

      comment.text = newText;

      saveComments();

      renderComments();

    }

  });

  deleteBtn.addEventListener("click", () => {

    if(isReply){

      const parentComment = comments.find(c => c.id === parentId);

      parentComment.replies =
        parentComment.replies.filter(r => r.id !== comment.id);

    }else{

      comments = comments.filter(c => c.id !== comment.id);

    }

    saveComments();

    renderComments();

  });

  replyBtn.addEventListener("click", () => {

    const replyBox = document.createElement("div");

    replyBox.classList.add("reply-box");

    replyBox.innerHTML = `
    
      <textarea placeholder="Write a reply"></textarea>

      <button>Reply</button>
    
    `;

    div.appendChild(replyBox);

    const replyTextarea = replyBox.querySelector("textarea");

    const replySubmitBtn = replyBox.querySelector("button");

    replySubmitBtn.addEventListener("click", () => {

      if(replyTextarea.value.trim() === "") return;

      const newReply = {

        id:Date.now(),

        username:"you",

        time:"Just now",

        text:replyTextarea.value,

        score:0

      };

      if(isReply){

        const parentComment =
          comments.find(c => c.id === parentId);

        parentComment.replies.push(newReply);

      }else{

        const currentComment =
          comments.find(c => c.id === comment.id);

        currentComment.replies.push(newReply);

      }

      saveComments();

      renderComments();

    });

  });

  return div;

}

sendBtn.addEventListener("click", () => {

  if(commentInput.value.trim() === "") return;

  const newComment = {

    id:Date.now(),

    username:"you",

    time:"Just now",

    text:commentInput.value,

    score:0,

    replies:[]

  };

  comments.push(newComment);

  commentInput.value = "";

  saveComments();

  renderComments();

});

renderComments();