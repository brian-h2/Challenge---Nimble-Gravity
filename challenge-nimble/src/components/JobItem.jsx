import { useState } from "react";
import { applyToJob } from "../services/api";

export default function JobItem({ jobTitle, candidateId, candidateuuid,applicationId, jobId }) {
    const [repoUrl, setRepoUrl] = useState("");
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const applyJobHandler = async () => {

        setLoading(true);
        setError(null);
        setSuccess(false);

        if(!repoUrl) {
            setError("URL of repository is required");
            setLoading(false);
            return;
        }

        try {
            const body = {
                uuid: candidateuuid,
                applicationId: applicationId,
                jobId, 
                candidateId: candidateId,
                repoUrl: repoUrl
            }

            await applyToJob(body);
            setSuccess(true);
            setRepoUrl("");
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <div style={{ border: "1px solid #6b6b6b", borderRadius: 6, padding: 16, marginBottom: 12, width: "50%", margin: "20px auto"}}>
                
                <h2>{jobTitle}</h2>
                
                <label style={{ display: "block", marginBottom: 6 }}> URL of your repository:</label>

                <input
                    type="text"
                    value={repoUrl}
                    onChange={(e) => setRepoUrl(e.target.value)} 
                    style={{ width: "100%", padding: "8px 2px", border: "1px solid #ccc", borderRadius: 4,marginBottom: 10}}     
                />
                
                <button onClick={applyJobHandler} disabled={loading} style={{padding: "10px 20px",backgroundColor: "#007BFF",color: "white",border: "none",borderRadius: 4,cursor: loading ? "not-allowed" : "pointer"}}>
                    {loading ? "Applying..." : "Apply"}
                </button>

                {error && <p style={{color: "red", marginTop: 10, fontSize: "14px"}}>{error}</p>}
                {success && <p style={{color: "green", marginTop: 10, fontSize: "14px"}}>Application successful</p>}
            </div>
        
        </>
    )
}