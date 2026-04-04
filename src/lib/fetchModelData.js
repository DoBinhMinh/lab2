function fetchModel(url) {
  return fetch("http://localhost:8081" + url).then((response) => {
    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }
    return response.json();
  });
}

export default fetchModel;