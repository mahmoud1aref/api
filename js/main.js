
(function getApi() {

    var xhttp = new XMLHttpRequest;
    xhttp.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
            var result = this.responseText;
            var mohamed = JSON.parse(result);
            // var mohamed = mohamed.recipes;

            var myText = "";
            for(var i=0; i<mohamed.length; i++){

                var cartoona =  ` 
                                    <div class="col-md-4 text-center mb-4">
                                        <img src="${mohamed[i].image}"class= 'img-fluid' style="height:350px" >
                                        <h4>${mohamed[i].title}</h4>
                                        <h6>${mohamed[i].id}</h6>
                                        <h6>${mohamed[i].category}</h6>
                                        <h6>${mohamed[i].price}$</h6>
                                    </div>
                                `; 
                                myText = myText+cartoona;
            }

            document.querySelector(".test").innerHTML = myText;

        }
    }

    xhttp.open("GET","https://fakestoreapi.com/products", true);
    xhttp.send();
})();
