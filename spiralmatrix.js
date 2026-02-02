

function spiralTransal(matrix, r, c) {
    let top = 0;
    let bottom = r - 1;
    let left = 0;
    let right = c - 1;

    let result = [];
    // top row(left -> right)
    while (top <= bottom && left <= right) {
        for (let i = left; i <= right; i++) {
            result.push(matrix[top][i]);
        }
        top++;
        // top -> buttom
        for (let i = top; i <= bottom; i++) {
            result.push(matrix[i][right]);
        }
        right--;

        // roght to left

        if (top < bottom) {
            for (let i = right; i >= left; i--) {
                result.push(matrix[bottom][i]);
            }
            bottom--;


        }
        // button -> top
        if (left <= right) {
            for (let i = bottom; i >= top; i--) {
                result.push(matrix[i][left]);
            }
            left++;
        }

    }
    console.log(result.join(" "));

}




let matrix = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
    [13, 14, 15, 16]
];
spiralTransal(matrix, 4, 4);


