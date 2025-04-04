
async function generalFetch(url) {
    try {
        const response = await fetch(url);
        const data = await response.json();
        console.log(data);
        // generateListOfCandidate(data.data);
        return data.data;
    } catch (error) {
        console.log(error);

    }
}

async function generalFetchPost(url, empdata) {
    // console.log(empdata);
    
    try {
        const response = await fetch(url, {
            // headers :{ "Content-Type" : "application/json"},
            method: "post",
            body: empdata,

        });
        const data = await response.json();
        console.log(data);

        // return data.data;
    } catch (error) {
        console.log(error);

    }
}

