var productnameInput = document.getElementById("productname")
var productpriceInput = document.getElementById("productprice")
var productcategoryInput = document.getElementById("productcategory")
var productDescriptionInput = document.getElementById("productDescription")
var productimgInput = document.getElementById("productimg")
var searchInput = document.getElementById("productsearch");

var savebtn = document.getElementById("addbtn")
var ubdatebttn = document.getElementById("ubdatebtn")
var temp

var regex = {
  productname: {
    value: /^[A-Z][a-z]{2,10}$/,
    isvalid: false
  },
  productprice: {
    value: /^([1-9][0-9]|100)$/,
    isvalid: false
  },
  productcategory: {
    value: /^(tv|laptop|screen|mopile)$/i,
    isvalid: false
  },
  productDescription: {
    value: /^.{60}$/,
    isvalid: false
  }
}

var prouducts = [] //global scope

if (localStorage.getItem("prouducts") !== null) {
  prouducts = JSON.parse(localStorage.getItem("prouducts"))
  displayprouducts(prouducts)
}

function addproduct() {
  var product = {
    id: prouducts.length,
    name: productnameInput.value,
    price: productpriceInput.value,
    category: productcategoryInput.value,
    Description: productDescriptionInput.value,
    image: productimgInput.files[0]?.name
  }
  prouducts.push(product)
  displayprouducts(prouducts)
  localStorage.setItem("prouducts", JSON.stringify(prouducts))

  clearForm()
   
  regex.productname.isvalid = false
  regex.productprice.isvalid = false
  regex.productcategory.isvalid = false
  regex.productDescription.isvalid = false

  toggleAddBtn() 
}

function displayprouducts(list) {
  var cartona = ''
  for (i = 0; i < list.length; i++) {
    if (searchInput.value == "") {
      list[i].newname = null
    }
    cartona += `
      <tr>
        <th scope="row">${i + 1}</th>
        <td>
          <img src="${list[i]?.image ? 'img/' + list[i].image : 'img/not.jpg'}" style="width: 50px" alt="">
        </td>
        <td>${list[i]?.newname ? list[i].newname : list[i]?.name}</td>
        <td>${list[i]?.price}</td>
        <td>${list[i]?.category}</td>
        <td>${list[i]?.Description}</td>
        <td>
          <button class="btn btn-danger" onclick="deleteprouduct(${list[i].id})"><i class="fa-solid fa-trash"></i> delete</button>
          <button class="btn btn-success" onclick="fillubdateinput(${i})"><i class="fa-solid fa-pen-to-square"></i> update</button>
        </td>
      </tr>
    `
  }
  document.getElementById("010025").innerHTML = cartona
}

function deleteprouduct(id) {
  for (var i = 0; i < prouducts.length; i++) {
    if (id == prouducts[i].id) {
      prouducts.splice(i, 1);
      displayprouducts(prouducts);
      localStorage.setItem("prouducts", JSON.stringify(prouducts));
      break;
    }
  }
}

function fillubdateinput(index) {
  temp = index
  productnameInput.value = prouducts[index]?.name
  productpriceInput.value = prouducts[index]?.price
  productcategoryInput.value = prouducts[index]?.category
  productDescriptionInput.value = prouducts[index]?.Description

  savebtn.classList.add("d-none")
  ubdatebttn.classList.replace("d-none", "d-block")
}

function ubdateproduct() {
  prouducts[temp].name = productnameInput.value
  prouducts[temp].price = productpriceInput.value
  prouducts[temp].category = productcategoryInput.value
  prouducts[temp].Description = productDescriptionInput.value
  prouducts[temp].image = productimgInput.files[0]?.name
  displayprouducts(prouducts)
  localStorage.setItem("prouducts", JSON.stringify(prouducts))
  savebtn.classList.replace("d-none", "d-block")
  ubdatebttn.classList.replace("d-block", "d-none")

  clearForm()
}

function searchproduct(term) {
  if (term == "") {
    displayprouducts(prouducts)
    return
  }
  var searchitem = []
  for (var i = 0; i < prouducts.length; i++) {
    if (prouducts[i]?.name.toLowerCase().includes(term.toLowerCase()) == true) {
      prouducts[i].newname = prouducts[i].name.replace(term, `<span class="text-danger">${term}</span>`)
      searchitem.push(prouducts[i])
    }
  }
  displayprouducts(searchitem)
}

function validateproductInputs(element) {
  if (regex[element.id].value.test(element.value)) {
    element.classList.add("is-valid")
    element.classList.remove("is-invalid")
    regex[element.id].isvalid = true
     element.nextElementSibling.classList.replace("d-block","d-none")
  } else {
    element.classList.add("is-invalid")
    element.classList.remove("is-valid")
    regex[element.id].isvalid = false
    element.nextElementSibling.classList.replace("d-none", "d-block")

  }

  if (element.value == "") {
    element.classList.remove("is-invalid")
  }

  toggleAddBtn()
}

function clearForm() {
  productnameInput.value = ''
  productpriceInput.value = ''
  productcategoryInput.value = ''
  productDescriptionInput.value = ''
  productimgInput.value = ''
  productnameInput.classList.remove("is-valid")
  productpriceInput.classList.remove("is-valid")
  productcategoryInput.classList.remove("is-valid")
  productDescriptionInput.classList.remove("is-valid")
}

function toggleAddBtn() {
  if (
    regex.productname.isvalid == true &&
    regex.productcategory.isvalid == true &&
    regex.productprice.isvalid == true &&
    regex.productDescription.isvalid == true
  ) {
    savebtn.disabled = false
  } else {
    savebtn.disabled = true
  }
}
var main_image= document.querySelector(".main_image img")
var imgs = document.querySelectorAll(".images img")
for(var i =0; i<imgs.length;i++){
  imgs[i].addEventListener("click",function(e){
    var currentSrc = e.target.currentSrc
    main_image.Src=currentSrc
  })
}
