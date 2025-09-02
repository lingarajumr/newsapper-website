let ApiKey="b8dc32bd2b834e9cbc317a80e80f7c02";
let url="https://newsapi.org/v2/everything"
let find=document.getElementById("searchinput")
let new_container=document.getElementById("new_container")
let loading=document.getElementById("loading")
let nodata=document.getElementById("nodata")

// console.log(find)
let displaynewsdata=(data)=>{
    let div=document.createElement("div")
    div.classList.add("card")

    
    let img=document.createElement("img")
    img.src=data.urlToImage
    img.style.width="80%"
    img.style.height="50%"
    img.style.borderRadius='10px'
    img.style.margin="10px"
    div.appendChild(img)

    let author=document.createElement("h4")
    author.innerText=data.content
    author.style.margin="10px"
    div.appendChild(author)
    new_container.appendChild(div)
    

}
let allnewsdata=(data)=>{
    if(data.length===0){
        nodata.style.display="block"
    }
    else{
    for(let item of data){
        displaynewsdata(item)
    }
    }

}

let fetchData=async(finding)=>{
    try{
        loading.style.display="block"
        let data = await fetch(`${url}?q=${finding}&apiKey=${ApiKey}`)
        let jsonData= await data.json()
        loading.style.display="none"
        console.log(jsonData)
        allnewsdata(jsonData.articles)

    }catch(err){
        console.log(err)
    }
}
 fetchData("cinema")


let input=""
 find.addEventListener("keydown",(event)=>{
    if (event.key!="Enter"){
        input=input+event.key
    //    console.log(input,'1')
    
    }
    
     if (event.key=="Enter"){
        new_container.innerHTML=""
        fetchData(input)
        input=''
        // console.log(input,'2')
        find.value=""
    }
 })










