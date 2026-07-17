//value of the currency for the day

const USD = 5.14
const EUR = 5.88
const GBP = 6.91


const form = document.querySelector("form");
const amount = document.getElementById("amount");
const currency = document.getElementById("currency");
const footer = document.querySelector("main footer");
const description = document.getElementById("description");
const result =  document.getElementById("result");


//manipulating the input amount to receiv only numbers
amount.addEventListener("input", ()=>{
    const hasCharactersRegex = /\D+/g;
    amount.value = amount.value.replace(hasCharactersRegex, "");
})

// receveing the submit event from the form
form.onsubmit = (event)=>{
    event.preventDefault()

    switch (currency.value){
        case "USD":
            convertCurrency(amount.value, USD,"US$" );
            break
        case "EUR":
            convertCurrency(amount.value, EUR, "€");
            break
        case "GBP":
            convertCurrency(amount.value, GBP, "£");
            break

    }
}

//function to convert the currency

function convertCurrency(amount, price, symbol){
    try{
        //Showing the currency exchange rate selected.
        description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`;

        //calcuate the total
        let total = amount * price;

        //verify if the result is not a number
        if(isNaN(total)){
            return alert("Please, type the correct value for the conversion")
        }
        total = formatCurrencyBRL(total).replace("R$", "")
        //showing the total
        result.textContent = `${total} reais`

        //apply the class that shows the footer with the result
        footer.classList.add("show-result");

    }catch(error){
        //removes the class of the footer
        footer.classList.remove("show-result");
        
        console.log(error)
        alert("It was not possible to make the convertion. Try again later.");
    }
}

//format the currency to brazzilian real
function formatCurrencyBRL(value){
    //exchange to number for the utilization of toLocaleString 
    return Number(value).toLocaleString("pt-BR",{
        style: "currency",
        currency: "BRL"
    })
}