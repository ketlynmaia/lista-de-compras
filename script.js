const backButton = document.getElementById("back");
const newIten = document.getElementById("newIten");
const addButton = document.getElementById("add");
const lista = document.getElementById("lista");
const alertBox = document.querySelector(".alert");
let items = ["Pão de forma", "Bolacha", "Café preto", "Suco de laranja" ];

//aqui eu criei um event que com um click, o botão volta
backButton.addEventListener("click", function () {
  history.back();
});

//aqui eu fiz com que o button de adicionar item, pegue o resultado do input newItem
newIten.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    addButton.click();
  }
});

addButton.addEventListener("click", function () {
  const textValue = newIten.value.trim();
  if (textValue === "") {
    alert("Digite qual item que deseja adicionar a lista");
    return;
  }

  items.push(textValue);
  syncLocalStorage();
  renderList();

  //deixa o campo limpo para criar outro item
  newIten.value = "";

  //ja deixa o cursor no imput, para poder criar outro item sem ter que clicar no imput denovo
  newIten.focus();
});

//mensagem de alerta item excluido
function alertMessage() {
  alertBox.classList.add("show");

  setTimeout(() => {
    alertBox.classList.remove("show");
  }, 2000);
}

// função para adicionar item na lista
function addItemToList(item) {
  //criando um id para os elementos que serao adicionados na lista
  const id = Date.now();

  //vou criar um novo elemento a lista
  const checkItem = document.createElement("li");
  checkItem.classList.add("list");
  checkItem.innerHTML = `
        <div class="check-item">
          <input type="checkbox" id="${id}" name="iten" value="${item}">
          <label for="${id}">${item}</label>
        </div>

        <div class="icon-delete">
          <i class="hgi hgi-stroke hgi-delete-02" onclick="removeItem('${item}')"></i>
        </div>
`;

  //cria o item, e deixa no topo da lista
  lista.prepend(checkItem);
}

// função para salvar no local storage
function syncLocalStorage() {
  localStorage.setItem("items", JSON.stringify(items));
}

// função para carregar os items do localstorage
function loadLocalStorage() {
  const storedItems = localStorage.getItem("items");
  if (storedItems) {
    items = JSON.parse(storedItems);
  }
}

function removeItem(item) {
  items = items.filter(listItem => listItem !== item)

  syncLocalStorage();
  renderList();
  alertMessage();
}

//função para rendererizar a lista
function renderList() {
  lista.innerHTML = "";
  for (const item of items) {
    addItemToList(item);
  }
}

function init() {
  loadLocalStorage();
  renderList();
}

init();
