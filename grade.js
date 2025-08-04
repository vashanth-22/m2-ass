// grade calc sir i have used to hardcode the mark's insted we can go with the prompt to get input from users 

let tamil=80; //let tamil=Number(prompt("enter tamil marks: ")); i have used number sir to convert the given input 
// eventhough it will do by itself we can use to avoid getting string as iput
let english=90;
let math=70;
let sci=75;
let ss=80;

let t = tamil+english+math+sci+ss;
let tg=t/5;
//console.log(tg);

if (tg<100 && tg>=50 )
{
    if(tg>90)
    {
        console.log("you got 'A' Grade ");
    }

    else if (tg>80 && tg<=90){
        console.log("you got 'B' Grade");
    }

    else if (tg>70 && tg<=80){
        console.log("you got 'C' Grade");
    }

    else if (tg>60 && tg<=70){
        console.log("you got 'D' Grade");
    }

    else if (tg>=50 && tg<=60){
        console.log("you got 'E' Grade");
    }

}
else if (tg<50) {
    console.log("mark not eligble");
}

else {
    console.log(" enter proper mark ");
}