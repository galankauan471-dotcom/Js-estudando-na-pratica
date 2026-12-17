const convertButton = document.querySelector('.convert-button')
const currencySelect = document.querySelector(".currency-select")

function convertValues() {
    const inputValue = document.querySelector('.input-currency').value
    const valorConvert = document.querySelector(".valor-convert") // valor em real
    const valorConvertido = document.querySelector(".valor") // valor convertido


    const dolarToday = 5.5
    const euroToday = 6.2


    if (currencySelect.value == "dolar") {
        valorConvertido.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(inputValue / dolarToday)
    }

    if (currencySelect.value == "euro") {
        valorConvertido.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR",
        }).format(inputValue / euroToday)
    }

    valorConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(inputValue)



}

function changeCurrency() {
   const currencyName = document.getElementById("currency-name")
   const currencyImg = document.querySelector(".dolar")

   if (currencySelect.value == "dolar") {
         currencyName.innerHTML = "Dolar Americano"
         currencyImg.src = "./assets/0bd85ff79a7dabec33201d95eb1a05fdea133971.png"
   }

    if (currencySelect.value == "euro") {
         currencyName.innerHTML = "Euro"
         currencyImg.src = "./assets/e821c316359fe6050c52b9c7479798be6e1584e2.png"
    }

convertValues() 
}

currencySelect.addEventListener("change", changeCurrency)
convertButton.addEventListener("click", convertValues)
