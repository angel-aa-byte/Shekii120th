// ---------- PASSWORD LOGIC ----------
const lockScreen = document.getElementById("lock-screen");
const mainContent = document.getElementById("main-content");
const passwordInput = document.getElementById("password-input");
const passwordButton = document.getElementById("password-button");
const passwordError = document.getElementById("password-error");

const CORRECT_PASSWORD = "mimi";

passwordButton.addEventListener("click", () => {
    const entered = passwordInput.value;
    if (entered === CORRECT_PASSWORD) {
        lockScreen.style.display = "none";
        mainContent.style.filter = "none";
    } else {
        passwordError.textContent = "Incorrect password. Try again.";
    }
});


// ---------- FRIENDS' MESSAGES WITH FIREBASE ----------
const messagesList = document.getElementById("messages-list");
const friendNameInput = document.getElementById("friend-name");
const friendMessageInput = document.getElementById("friend-message");
const addMessageButton = document.getElementById("add-message-button");

// Listen for messages in Firebase
firebase.database().ref("messages").on("value", snapshot => {
    messagesList.innerHTML = "";

    snapshot.forEach(child => {
        const data = child.val();
        const id = child.key;

        const messageDiv = document.createElement("div");
        messageDiv.className = "message";

        const title = document.createElement("h3");
        title.textContent = `From ${data.name}`;

        const text = document.createElement("p");
        text.textContent = data.text;

        // EDIT BUTTON
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";
        editBtn.addEventListener("click", () => {
            const newText = prompt("Edit the message:", data.text);
            if (newText && newText.trim() !== "") {
                firebase.database().ref("messages/" + id).update({
                    text: newText.trim()
                });
            }
        });

        // DELETE BUTTON
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.addEventListener("click", () => {
            firebase.database().ref("messages/" + id).remove();
        });

        messageDiv.appendChild(title);
        messageDiv.appendChild(text);
        messageDiv.appendChild(editBtn);
        messageDiv.appendChild(deleteBtn);

        messagesList.appendChild(messageDiv);
    });
});

// Add new message
addMessageButton.addEventListener("click", () => {
    const name = friendNameInput.value.trim();
    const messageText = friendMessageInput.value.trim();

    if (!name || !messageText) return;

    firebase.database().ref("messages").push({
        name: name,
        text: messageText
    });

    friendNameInput.value = "";
    friendMessageInput.value = "";
});


// ---------- QUIZ GAME ----------
const quizOptions = document.querySelectorAll(".quiz-option");
const quizSubmit = document.getElementById("quiz-submit");
const quizResult = document.getElementById("quiz-result");

quizOptions.forEach(option => {
    option.addEventListener("click", () => {
        const parent = option.parentElement;
        parent.querySelectorAll(".quiz-option").forEach(o => o.classList.remove("selected"));
        option.classList.add("selected");
    });
});

quizSubmit.addEventListener("click", () => {
    let score = 0;
    let total = 0;

    document.querySelectorAll(".quiz-question").forEach(question => {
        const correctLetter = question.dataset.answer;
        const selected = question.querySelector(".quiz-option.selected");

        total++;

        if (selected && selected.dataset.option === correctLetter) {
            score++;
        }
    });

    quizResult.textContent = `You scored ${score} out of ${total}.`;
});


// ---------- FLOWERS ----------
const flowersGrid = document.getElementById("flowers-grid");
const flowerMessage = document.getElementById("flower-message");
const flowerSymbolInput = document.getElementById("flower-symbol");
const flowerTextInput = document.getElementById("flower-text");
const addFlowerButton = document.getElementById("add-flower-button");

flowersGrid.addEventListener("click", (event) => {
    const target = event.target;

    if (target.classList.contains("flower")) {
        const msg = target.getAttribute("data-message");
        flowerMessage.textContent = msg || "";

        if (msg === "secret") {
            document.getElementById("secret-message").style.display = "block";
        }
    }
});

addFlowerButton.addEventListener("click", () => {
    const symbol = flowerSymbolInput.value.trim();
    const text = flowerTextInput.value.trim();

    if (!symbol || !text) return;

    const newFlower = document.createElement("div");
    newFlower.className = "flower";
    newFlower.textContent = symbol;
    newFlower.setAttribute("data-message", text);

    flowersGrid.appendChild(newFlower);

    flowerSymbolInput.value = "";
    flowerTextInput.value = "";
});

