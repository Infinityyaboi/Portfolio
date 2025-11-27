let imgLis = ["Pluto_Concept.png", "Maya_Concept.png", "Final_Lillie_Concept.png", "Journeys_Lillie_Concept.png", "image.png", "Teen Elio.png"];
let altLis =["Pluto Concept", "Maya Concept", "Adult Lillie Concept", "Teen Lillie Concrpt", "Adult Elio Concept", "Alola Elio Concept"];

var myimage=document.querySelector("#imageid");
var myalt=document.querySelector("#altid");



curr = 4;

function goBack(){
    let v1 =imgLis[curr];
    let v2 = altLis[curr];
    if(curr == 0){
        curr = imgLis.length - 1;
    } else{
        curr -= 1;
    }
    console.log(curr);
    console.log(v1);
    myimage.src= v1;
    myalt.src= v2; 
}

function Next(){
    let v1 =imgLis[curr];
    let v2 = altLis[curr];
    if(curr == imgLis.length - 1){
        curr = 0;
    } else{
        curr += 1;
    }
    console.log(curr);
    myimage.src=v1;
    myalt.src=v2; 
}