var filter = function(arr, fn) {
    // Create a new array to store filtered elements
    const filteredArr = [];
    
    // Iterate through each element in the original array
    for (let i = 0; i < arr.length; i++) {
        // Apply the filter function with element and index
        // If the result is truthy, add the element to our result
        if (fn(arr[i], i)) {
            filteredArr.push(arr[i]);
        }
    }
    
    return filteredArr;
};