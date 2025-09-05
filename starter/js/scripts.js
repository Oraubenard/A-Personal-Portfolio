//handling about me part:
fetch('starter/data/aboutMeData.json')
  .then(response => response.json())
  .then(data => {
    let aboutMe = data.aboutMe;
    let headshot = data.headshot

    //note that data I got for headshot cannnot be applied
    //direclty to the img source so I worte the dir manually
    const aboutMeDiv = document.getElementById('aboutMe')
    aboutMeDiv.innerHTML = `
      <p>${aboutMe}</p>
      <div class="headshotContainer">
        <img src="starter/images/headshot.webp" alt=""/>
      </div>
    `;
  })
  .catch(error => {
    console.error('error fetching data:', error);
  });

//handling projects part:
fetch('starter/data/projectsData.json')
  .then(response => response.json())
  .then(data => {
    const projectsSidebar = document.getElementById("projectList")
    const projectsFragment= document.createDocumentFragment()
    for (p of data)
    {
      const projCard = document.createElement("div")
      projCard.classList.add("projectCard")
      projCard.id = p.project_id

      projCard.style.backgroundImage ="url('starter/images/card_placeholder_bg.webp')"
      if(p.card_image !== undefined)
      {
        const tempImgText = p.card_image.replace("..","starter")
        
        console.log(tempImgText)
        projCard.style.backgroundImage =`url('${tempImgText}')`
      }
      projCard.innerHTML = `
          <h4>${p.project_name}</h4>
          <p>${p.short_description === undefined ? "" : p.short_description}<p>
      `
      projectsFragment.append(projCard)
    }
    projectsSidebar.appendChild(projectsFragment)
    projectsSidebar.addEventListener("click", (event) => {
      const id = event.target.id
      console.log(id)
      const targetProject = data.find(p => p.project_id === id)

      const projSpotLight = document.getElementById("spotlightTitles")
      const projSpotLightExternalDiv = document.getElementById("projectSpotlight")
      projSpotLight.innerHTML = `
          <h2>${targetProject.project_name}</h2>
          <p>${targetProject.long_description === undefined ? "" :  targetProject.long_description}</p>
          <a href="${targetProject.url === undefined ? "" : targetProject.url}">Click here to see more...</a>
      `;
      projSpotLightExternalDiv.style.backgroundImage ="url('starter/images/spotlight_placeholder_bg.webp')"
      if(targetProject.spotlight_image !== undefined)
      {
        const tempImgText = targetProject.spotlight_image.replace("..","starter")
        
        projSpotLightExternalDiv.style.backgroundImage =`url('${tempImgText}')`
      }
    }) 
  })
  .catch(error => {
    console.error('error fetching data:', error)
  });

//handling scrolling using arrows part:
const leftArrow = document.querySelector(".arrow-left")
const rightArrow = document.querySelector(".arrow-right")

const projectsList = document.getElementById("projectList")

const isLargeScreen = window.matchMedia("(min-width: 1024px)")

function scroll(direction) {
 console.log("scrolling", direction);
  if (isLargeScreen.matches)
  {
    projectsList.scrollBy(0, direction === "left" ? -300 : 300);
  }
  else
  {
    projectsList.scrollBy(direction === "left" ? -300 : 300 , 0);
  }
}

leftArrow.addEventListener("click", () => scroll("left"));
rightArrow.addEventListener("click", () => scroll("right"));

//valdiation part:
const submitBtn = document.getElementById("formsubmit")

submitBtn.addEventListener("click", handleSubmit)

function handleSubmit()
{
  const email = document.getElementById("contactEmail").value
  const msg = document.getElementById("contactMessage").value
  
  const domain = (email.split("@"))[1]
  const illegalChars = '/[^a-zA-Z0-9@._-]/'
  if (email === ""){
    alert("empty email")
  }
  else if(!email.includes("@")){
    alert("missing @ sign in the email")
  }
  else if(!domain.includes("."))
  {
    alert("incorrect domain name")
  }
  else if (illegalChars.test(email))
  {
    alert("email contains illegal characters")
  }
  if (msg === ""){
    alert("empty msg")
  }
  else if (illegalChars.test(msg))
  {
    alert("msg contains illegal characters")
  }
  else if (msg.length > 300)
  {
    alert("long msg")
  }
  
}

//txt area character count
const msgTxtArea = document.getElementById("contactMessage")
const charLeft = document.getElementById("charactersLeft")

msgTxtArea.addEventListener("input", () => {
  let currentCount = msgTxtArea.value.length
  const errorMsg = document.getElementById("messageError")

  if (currentCount > 300){
    errorMsg.style.display = "block"
    msgTxtArea.style.color = "red"
    errorMsg.innerText = "Message exceeds 300 characters limit"
  }
  else {
    errorMsg.style.display = "none"
    msgTxtArea.style.color = "black"
  }
  charactersLeft.innerText = `Characters: ${currentCount}/300`
})