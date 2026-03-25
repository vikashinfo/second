console.log("hello");

const prams = new URLSearchParams(window.location.search);
console.log(prams);
const slugdata = prams.get("slug");
console.log(slugdata);

async function prsde() {
  try {
    const respeodid = await fetch("hend.json");
    const dataid = await respeodid.json();
    console.log(dataid);

    const data = dataid.products.find((item) => item.slug === slugdata);

    document.getElementById("proditd").innerHTML = `


   <div class="card" >
  <img src="${data.thumbnail}" class="card-img-top " alt="photo"/>


  ${data.images.map((item) => `<img src="${item}" class="map"/>`).join("")}
  <div class="card-body ">
    <h5 class="card-title "> title: ${data.title}</h5>
    
    <h4> brand: ${data.brand}</h4>
    <h2> price: ${data.price}</h2>
    
  </div>
</div>
    
    

    
    `;
  } catch (error) {
    console.log(error);
  }
}
prsde();
