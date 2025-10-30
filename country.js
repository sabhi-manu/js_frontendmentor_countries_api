let params = new URLSearchParams(document.location.search);
let name = params.get("name");

getCountry(name);

let contryInfoDiv = document.querySelector('.content');

async function getCountry(name) {
  try {
    let resp = await fetch(`https://restcountries.com/v3.1/name/${name}`);
    let data = await resp.json();
    let details = data[0];
    console.log(details);

    let detailsDiv = document.createElement('div');
    detailsDiv.innerHTML = `
      <div class="flage">
        <img src="${details.flags.svg}" alt="Flag of ${details.name.common}" />
      </div>

      <div class="countryDetails">
        <div class="name">${details.name.official}</div>

        <div class="countryInfo">
          <div class="left">
            <p><span class="hd">Native Name:</span> <span class="hdIn">${details.name.common}</span></p>
            <p><span class="hd">Population:</span> <span class="hdIn">${details.population.toLocaleString()}</span></p>
            <p><span class="hd">Region:</span> <span class="hdIn">${details.region}</span></p>
            <p><span class="hd">Subregion:</span> <span class="hdIn">${details.subregion}</span></p>
            <p><span class="hd">Capital:</span> <span class="hdIn">${details.capital?.[0] || "N/A"}</span></p>
          </div>

          <div class="right">
            <p><span class="hd">Top Level Domain:</span> <span class="hdIn">${details.tld?.[0] || "N/A"}</span></p>
            <p><span class="hd">Currencies:</span> <span class="hdIn">
              ${Object.values(details.currencies || {}).map(c => c.name).join(", ")}
            </span></p>
            <p><span class="hd">Languages:</span> <span class="hdIn">
              ${Object.values(details.languages || {}).join(", ")}
            </span></p>
          </div>
        </div>

        <div class="border">
          <p>Border Countries: 
            ${details.borders 
              ? details.borders.map(b => `<span>${b}</span>`).join(" ") 
              : "NA"}
          </p>
        </div>
      </div>
    `;

    contryInfoDiv.innerHTML = detailsDiv.innerHTML

  } catch (err) {
    console.error("Error:", err);
  }
}

let body = document.querySelector('.bodyMode')
let mode = document.querySelector('.mode')
mode.addEventListener('click',()=>{
 
  console.log('hello')
  body.classList.toggle("dark")
  if(body.classList.contains("dark")){
    mode.innerText = "Dark Mode"
  }else {
    mode.innerText =  "Light Mode"
  }
})

