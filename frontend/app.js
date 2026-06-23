const productContainer = document.getElementById("products");

let allProducts = [];

async function loadProducts() {

    try {

        const response = await fetch(
            "http://localhost:5000/api/products"
        );

        const products =
            await response.json();

        allProducts = products;

        document.getElementById("count")
            .innerText =
            `Products Available: ${products.length}`;

        displayProducts(products);

        const searchInput =
            document.getElementById("search");

        searchInput.addEventListener(
            "input",
            searchProducts
        );

    }
    catch(error){

        console.error(
            "Error loading products:",
            error
        );
    }
}

function displayProducts(products){

    productContainer.innerHTML = "";

    products.forEach(product => {

        const card =
            document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `
            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <h3>${product.name}</h3>

            <p class="description">
             ${product.description}
            </p>

            <p>
                <strong>
                    ₹${product.price.toLocaleString()}
                </strong>
            </p>

            <button
                onclick="viewProduct('${product._id}')"
            >
                View Details
            </button>
        `;

        productContainer.appendChild(card);
    });
}

function searchProducts(){

    const keyword =
        document.getElementById("search")
        .value
        .toLowerCase();

    const filteredProducts =
        allProducts.filter(product =>
            product.name
            .toLowerCase()
            .includes(keyword)
        );

    displayProducts(filteredProducts);
}

function viewProduct(id){

    window.location.href =
        `product.html?id=${id}`;
}

loadProducts();