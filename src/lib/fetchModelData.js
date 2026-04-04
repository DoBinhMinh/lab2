function fetchModel(url) {
  return fetch("https://rrxf29-8081.csb.app" + url).then((response) => {
    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }
    return response.json();
  });
}

export default fetchModel;