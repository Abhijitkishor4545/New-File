function Max(arr) {

     let Max = arr[0];
     for(let i=1; i<arr.length; i++){
        if(arr[i]>Max){
            Max = num[i];

        }
        
    }
    return Max;
    

}

let arr = [1, 2, 3, 4, 5];
Max(arr);