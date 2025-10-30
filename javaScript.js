let cardContainer = document.querySelector('.cardContainer')
async function countryApi (){
    try {
        let resp = await fetch("https://restcountries.com/v3.1/independent?status=true")
        let data = await resp.json()
        
           data.forEach((val,ind)=>{
            // console.log(val)
            let aTag = document.createElement('a')
            aTag.href=`/country.html?name=${val.name.common}`
            aTag.innerHTML = `
                              <div class="card">
            <img
              src=${val.flags.svg}
              alt=${val.name.official}
            />
            <div class="details">
              <h1>${val.name.common}</h1>
              <p>
                <span class="detailsName">Population : </span
                ><span> ${val.population} </span>
              </p>
              <p><span class="detailsName">Region : </span><span>${val.region} </span></p>
              <p>
                <span class="detailsName">Capital : </span><span>${val.capital[0]}</span>
              </p>
            </div>
          </div>
            `
            cardContainer.append(aTag)

           })
    } catch (error) {
        console.log(error)
    }
}

countryApi()


let body = document.querySelector('.bodyMode')
let mode = document.querySelector('.mode')
mode.addEventListener('click',()=>{
 
  // console.log('hello')
  body.classList.toggle("dark")
  if(body.classList.contains("dark")){
    mode.innerText = "Dark Mode"
  }else {
    mode.innerText =  "Light Mode"
  }
})

// let searchBox = document.querySelector('#searchBar')

// searchBox.addEventListener('keyup',()=>{
//   console.log(searchBox.value)
  
// })