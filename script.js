const backButton = document.getElementById("back");
const newIten = document.getElementById("newIten");
const addButton = document.getElementById("add");
const lista = document.getElementById("lista");
const deleteButton = document.querySelector(".icon-delete");
const alertMessage = document.querySelector(".alert");
let ites = [];

//aqui eu criei um event que com um click, o botão volta
backButton.addEventListener("click", function () {
  history.back();
  console.log(backButton);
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

  //criando um id para os elementos que serao adicionados na lista
  const id = Date.now();

  //vou criar um novo elemento a lista
  const checkItem = document.createElement("li");
  checkItem.classList.add("list");
  checkItem.innerHTML = `
        <div class="check-item">
          <input type="checkbox" id="${id}" name="iten" value="${textValue}">
          <label for="${id}">${textValue}</label>
        </div>

        <div class="icon-delete">
          <i class="hgi hgi-stroke hgi-delete-02"></i>
        </div>
`;
  //fazendo funcionar o button de delete item
  const deleteButton = checkItem.querySelector(".icon-delete");
  deleteButton.addEventListener("click", () => {
    checkItem.remove();
  });

  //cria o item, e deixa no topo da lista
  lista.prepend(checkItem);

  //deixa o campo limpo para criar outro item
  newIten.value = "";

  //ja deixa o cursor no imput, para poder criar outro item sem ter que clicar no imput denovo
  newIten.focus();
});

// Uma função para renderizar os itens da lista no HTML
// Lista para guardar os itens salvos
