const BASE_URL = "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";

export const getListJobs = async () => {
    const res = await fetch(`${BASE_URL}/api/jobs/get-list`);

    let data;
    try {
        data = await res.json();
    } catch {
        data = null;
    }

    if (!res.ok) {
        throw new Error( data?.error || data?.message || `Error ${res.status}: Bad Request`);
    }

    return data;
}

export const getEmailCandidate = async (email) => {
    const res = await fetch(`${BASE_URL}/api/candidate/get-by-email?email=${email}`);

    let data;
    try {
        data = await res.json();
    } catch {
        data = null;
    }

    if (!res.ok) {
        throw new Error( data?.error || data?.message || `Error ${res.status}: Bad Request`);
    }

    return data;
    
} 

export const applyToJob = async (Application) => {

    const body = {
        uuid: String(Application.uuid),
        applicationId: String(Application.applicationId),   // antes "uuid"
        candidateId: String(Application.candidateId),
        jobId: String(Application.jobId),
        repoUrl: Application.repoUrl
    }

    const res = await fetch(`${BASE_URL}/api/candidate/apply-to-job`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    });

    let data;
    try {
        data = await res.json();
    } catch (error) {
        data = null;
    }

    console.log("RESPONSE DATA:", data);

    if (!res.ok) {
        throw new Error( data?.error || data?.message || `Error ${res.status}: Bad Request`);
    }
    

    return data;
}

