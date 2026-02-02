function Sorting(arr){
    for(let i=0; i<arr.length; i++){
        for(let j=0; j<arr.length-1; j++){
            //swap
            if(arr[j]>arr[j+1]){

            let temp = arr[j];
            arr[j] = arr[j+1];
            arr[j+1] = temp;

            }
        }
        return arr;
    }
    let arr= [4,1,3,7,8];
    let result = Sorting(arr);
    console.log(result);

    
}