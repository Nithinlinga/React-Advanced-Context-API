const myPromise = new Promise((resolve, reject) => {
  fetch("http://localhost:3001/dishes")
    .then((response) => {
      if (!response.ok) {
        reject(new Error("Error occured"));
      } else resolve(response.json());
    })
    .catch((error) => reject(new Error(error)));
}).catch((error) => reject());
myPromise
  .then((response) => console.log(response))
  .catch((error) => console.log("dd", error));
