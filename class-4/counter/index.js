function incrementCounter() {
    const currentvalue =document.getElementById("btn").innerHTML;
    console.log(currentvalue.split(" ")[1]);
    const cvalue = parseInt(currentvalue.split(" ")[1]) + 1;
    document.getElementById("btn").innerHTML = "Counter " + cvalue;
}