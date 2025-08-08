function compileCode() {
  const code = document.getElementById("code").value;
  const langId = document.getElementById("language").value;
  const outputDiv = document.getElementById("output");

  const proxyUrl = "https://corsproxy.io/?";
  const baseUrl = "https://codequotient.com/api";

  outputDiv.innerText = "Submitting code...";

  fetch(proxyUrl + `${baseUrl}/executeCode`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ code: code, langId: langId })
  })
    .then(res => res.json())
    .then(data => {
      if (data.error) {
        outputDiv.innerText = "Error: " + data.error;
      } else {
        const codeId = data.codeId;
        outputDiv.innerText = "Code submitted. Waiting for result...";

        const interval = setInterval(() => {
          fetch(proxyUrl + `${baseUrl}/codeResult/${codeId}`)
            .then(res => res.json())
            .then(result => {
              if (result.data && Object.keys(result.data).length !== 0) {
                clearInterval(interval);
                if (result.data.errors) {
                  outputDiv.innerText = "Errors:\n" + result.data.errors;
                } else {
                  outputDiv.innerText = "Output:\n" + result.data.output;
                }
              }
            })
            .catch(err => {
              clearInterval(interval);
              outputDiv.innerText = "Error fetching result: " + err;
            });
        }, 1000);
      }
    })
    .catch(err => {
      outputDiv.innerText = "Request Failed: " + err;
    });
}
