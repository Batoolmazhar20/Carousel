var nature = [

"https://thumbs.dreamstime.com/b/landscape-sunset-view-morain-lake-mountain-range-alberta-canada-44613434.jpg ",

    "https://t3.ftcdn.net/jpg/03/17/76/74/360_F_317767458_nk3rKiYqwgRgIfpp0tx2CeqsAtKdHjyu.jpg",

    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"  
]

var index = 0;

function next(){
    var forest = document.getElementById("forest")
    if(index == nature.length - 1 ){
        index = 0;

    } else{
        index++;
    }
    forest.src = nature[index];
}

function previous(){
    var forest = document.getElementById("forest")
    if(index == 0){
        index = nature.length -1 ;

    }else{
        index--;
    }
    forest.src = nature[index]
}