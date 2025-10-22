var link = "https://api.chucknorris.io/jokes/random";

fetch(link)
    .then(x => x.json()) // Duhesh me i kallzu qfar formati i ki t'dhanat
    .then(y => document.getElementById("cat").innerHTML = `
<p>${y.value}</p>