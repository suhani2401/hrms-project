
async function generalFetch(url) {

    try {
    
        const response = await fetch(url);
        const data = await response.json();
        console.log(data);
        // generateListOfCandidate(data.data);
        if(response.ok){
            // showMsg("jumd6tjyujhnykmy ", "reygtrhythys5 tshys657j5u7tj kyj 5d6yn44dj675h64h5")
            return data.data;
        }else{
            return false;
        }
    } catch (error) {
        console.log(error);

    }
}

async function generalFetchPost(url, empdata=null) {
    // console.log(empdata);
    
    try {
        const response = await fetch(url, {
            // headers :{ "Content-Type" : "application/json"},
            method: "post",
            body: empdata,

        });
        const data = await response.json();
        //console.log(data);

        return data;

        // return data.data;
        // if(response.ok){    
        //     return true;
        // }else{
        //     return false;
        // }
    } catch (error) {
        console.log(error);

    }
}

async function getData(url, data) {
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ data })
        });
        // if (!response.ok) {
        //     throw new Error(`Response Status: ${response.status}`);
        // }
        const result = await response.json();
        console.log(result);
        
        return result;

    } catch (error) {
        console.log(error);
    }
}

async function generalFetchNew(url) {

    try {
    
        const response = await fetch(url);
        const data = await response.json();
        console.log(data);
        // generateListOfCandidate(data.data);
        if(response.ok){
            // showMsg("jumd6tjyujhnykmy ", "reygtrhythys5 tshys657j5u7tj kyj 5d6yn44dj675h64h5")
            return data;
        }else{
            return false;
        }
    } catch (error) {
        console.log(error);

    }
}