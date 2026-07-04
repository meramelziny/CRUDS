var inputName=document.getElementById("productName");
var inputPrice=document.getElementById("productPrice");
var inputCategory=document.getElementById("productCategory");
var inputdescription=document.getElementById("productDescribtion");
var inputImage=document.getElementById("productimg")
var rowData=document.getElementById("rowData")
var inputSearch=document.getElementById("productSearch")
var productList;  //arrayofobject
var indexUpdated;
if (localStorage.getItem("product")==null){
    productList=[];
}else{
    productList=JSON.parse(localStorage.getItem("product"));
    displayProduct(productList);
}
var product

// get product from form
function getProduct(){
    product={
        Name:inputName.value,
        Price:inputPrice.value,
        Category:inputCategory.value,
        Description:inputdescription.value,
        pImage:'Images/'+inputImage.files[0]?.name
    }
    productList.push(product)
    console.log(productList)
    localStorage.setItem("product",JSON.stringify(productList))
    clearForm()
    displayProduct(productList)
}



// clear form
function clearForm(){
    inputName.value=null;
    inputPrice.value=null;
    inputCategory.value=null;
    inputdescription.value=null;
    inputImage.value=null
}


// display
function displayProduct(arr){
    var cartona=``
    for(var i=0;i<arr.length;i++){
        cartona+=`<div class="col-md-6 col-lg-4">
            <div class="inner ">
                <div class="card border-0 shadow">
                <img src="${arr[i].pImage}" class="card-img-top" alt="productImage">
                <div class="card-body">
                    <h5 class="card-title">${arr[i].Name}</h5>
                    <p class="card-text">${arr[i].Description}</p>
                    <h6>
                        <span class="fw-bold">
                            Price:
                        </span>${arr[i].Price}
                    </h6>
                    <h6>
                        <span class="fw-bold">
                            Category:
                        </span>${arr[i].Category}
                    </h6>
                    <button onclick="update(${i})" class=" btn btn-warning">Update</button>
                    <button onclick="deleteProduct(${i})" class=" btn btn-danger">Delete</button>
                </div>
            </div>
            </div>
        </div>`}
    rowData.innerHTML=cartona
}


// delete 
function deleteProduct(element){
productList.splice(element,1)
console.log(productList)
localStorage.setItem("product",JSON.stringify(productList))
displayProduct(productList)
}

// search
function searchProduct(){
    searchResult=[];
    for(var i=0;i<productList.length;i++){
        if(productList[i].Name.toLowerCase().includes(inputSearch.value.toLowerCase())){
            searchResult.push(productList[i])
        }
    
    }
    // console.log(searchResult)
    displayProduct(searchResult)
}
// update
function update(element){
    indexUpdated=element
        inputName.value=productList[element].Name;
        inputCategory.value=productList[element].Category;
        inputPrice.value=productList[element].Price;
        inputdescription.value=productList[element].Description;
        inputImage.files[0]=productList[element].pImage
        document.getElementById("Add").classList.add("d-none");
        document.getElementById("Save").classList.remove("d-none");
    
}

function save(){
        productList[indexUpdated].Name=inputName.value
        productList[indexUpdated].Category=inputCategory.value
        productList[indexUpdated].Description=inputdescription.value
        productList[indexUpdated].Price=inputPrice.value
        productList[indexUpdated].pImage='Images/'+inputImage.files[0]?.name
        console.log(productList)
        localStorage.setItem("product",JSON.stringify(productList))
        displayProduct(productList)
        clearForm()
        document.getElementById("Add").classList.remove("d-none")
        document.getElementById("Save").classList.remove("d-none")
        document.getElementById("Save").classList.add("d-none")

    }


