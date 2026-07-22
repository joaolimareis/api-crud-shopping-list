const API_URL = "http://localhost:8080/api";


// Carregar itens quando abrir a página
document.addEventListener("DOMContentLoaded", () => {
    getItems();

    const form = document.getElementById("itemForm");

    form.addEventListener("submit", createItem);


    const search = document.getElementById("search");

    search.addEventListener("input", searchItems);
});



// ===============================
// BUSCAR TODOS OS ITENS
// ===============================

async function getItems() {

    try {

        const response = await fetch(`${API_URL}/itens`);

        const data = await response.json();

        renderItems(data.items);


    } catch(error){

        console.log(error);

    }

}



// ===============================
// MOSTRAR ITENS NA TELA
// ===============================

function renderItems(items){


    const container = document.getElementById("items");

    container.innerHTML = "";


    items.forEach(item => {


        const div = document.createElement("div");

        div.classList.add("card");


        div.innerHTML = `

            <h3>${item.name}</h3>

            <p>
                Quantidade:
                ${item.quantity}
            </p>

            <p>
                Categoria:
                ${item.category ?? "Sem categoria"}
            </p>


            <p>
                Status:
                ${
                    item.purchased
                    ? "✅ Comprado"
                    : "🛒 Pendente"
                }
            </p>


            <button onclick="togglePurchased('${item._id}')">
                Comprar
            </button>


            <button onclick="deleteItem('${item._id}')">
                Excluir
            </button>


        `;


        container.appendChild(div);


    });


}




// ===============================
// CRIAR ITEM
// ===============================


async function createItem(event){


    event.preventDefault();



    const body = {


        name:
        document.getElementById("name").value,


        quantity:
        Number(
            document.getElementById("quantity").value
        ),


        category:
        document.getElementById("category").value



    };



    await fetch(`${API_URL}/item`,{


        method:"POST",


        headers:{


            "Content-Type":"application/json"


        },


        body:
        JSON.stringify(body)



    });



    event.target.reset();


    getItems();


}





// ===============================
// DELETAR ITEM
// ===============================


async function deleteItem(id){


    await fetch(`${API_URL}/item/${id}`,{


        method:"DELETE"


    });



    getItems();


}




// ===============================
// ALTERAR STATUS COMPRADO
// ===============================


async function togglePurchased(id){


    await fetch(`${API_URL}/item/${id}`,{


        method:"PATCH"


    });



    getItems();


}




// ===============================
// PESQUISA
// ===============================


async function searchItems(){


    const value =
    document
    .getElementById("search")
    .value
    .toLowerCase();



    const response =
    await fetch(`${API_URL}/itens`);



    const data =
    await response.json();



    const filtered =
    data.items.filter(item =>


        item.name
        .toLowerCase()
        .includes(value)


    );



    renderItems(filtered);


}