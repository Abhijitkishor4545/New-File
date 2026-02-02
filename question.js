function simpsort(arr){
    let result = [];

    while(arr.length >0){
        let smallest = 0;
        for(let i=1; i<arr.length; i++){
            if(arr[i]<arr[smallest]){
                smallest = i;
            }
        }
        result.push(arr[smallest]);
        arr.splice(smallest,1);
    }
    return result;

}

console.log(output);
