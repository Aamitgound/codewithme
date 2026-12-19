// const URL = " ttp://jsonplaceholder.typicode.com/posts"
// const factPara = document.querySelector("#fact");
// const btn = document.querySelector("#btn");


// let promise = fetch(URL);
// console.log(promise);


// // const getFacts = async() => {
// //     console.log("gatting data...")
// //     let response = await fetch(URL);
// //     console.log(response);
// //     let data = await response.json();
// //     // console.log(data[0].body)
// //     factPara.innerbody = data[1].body;
// // };


// function getFacts(){
//     fetch(URL)
//     .then((response) => {
//         return response.json();
//     })
//     .then((data) => {
//         console.log(data);
//         factPara.innerText = data[1].body;
//     });
// }
// btn.addEventListener("click", getFacts);

fetch('https://v6.exchangerate-api.com/v6/097f44eb8c7e7b9b72519907/latest/USD')
  .then(response => response.json())
  .then(data => {
    console.log(data);
  });
