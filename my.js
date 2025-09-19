let products = [
    "Sony",
    "Samsung",
    "Nokia",
    "Xiaomi",
    "Apple",
    "Oppo A71"
];

function displayProducts() {
    let tableBody = document.querySelector("#productTable tbody");
    tableBody.innerHTML = "";

    for (let i = 0; i < products.length; i++) {
        let row = `
                    <tr>
                        <td>${i + 1}</td>
                        <td>${products[i]}</td>
                        <td>
                            <button onclick="editProduct(${i})">Sửa</button>
                            <button onclick="deleteProduct(${i})">Xoá</button>
                        </td>
                    </tr>
                `;
        tableBody.innerHTML += row;
    }
    document.getElementById("count").innerText = products.length + " products";
}

function addProduct() {
    let newP = document.getElementById("newProduct").value;
    if (newP.trim() !== "") {
        products.push(newP);
        document.getElementById("newProduct").value = "";
        displayProducts();
        alert("Đã thêm sản phẩm mới");
    } else {
        alert("Vui lòng nhập tên sản phẩm");
    }
}

function editProduct(index) {
    let newName = prompt("Nhập tên mới:", products[index]);
    if (newName !== null && newName.trim() !== "") {
        products[index] = newName;
        displayProducts();
        alert("Đã sửa sản phẩm!");
    }
}

function deleteProduct(index) {
    if (confirm("Bạn có chắc muốn xoá sản phẩm này?")) {
        products.splice(index, 1);
        displayProducts();
        alert("Đã xoá sản phẩm!");
    }
}

displayProducts();
