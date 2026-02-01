const isLadduHere = true

function waitInQueue(){
        return new Promise((resolve,reject)=> {
            if(isLadduHere){
                resolve("Buy 10 laddus")
            }
            else{
                reject("Laddu finished")
            }
        })
}

async function buyLaddu(){
    try{
            const result =  await waitInQueue().then((message) => {
            console.log(message)
        })
            
    }
    catch(error){
        console.log(error)
    }
   

}

buyLaddu()