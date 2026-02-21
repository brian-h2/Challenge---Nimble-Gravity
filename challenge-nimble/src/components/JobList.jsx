import { useState,useEffect } from "react";
import { getListJobs, getEmailCandidate } from "../services/api";
import JobItem from "./JobItem";

export default function JobList() {

    const [candidate, setCandidate] = useState({});
    const [jobList, setJobList] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const email = "brianheredia200309@gmail.com"

    const fetchJobList = async () => {
        setLoading(true);
        setError(null);

        try {
            const jobs = await getListJobs();
            setJobList(jobs);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }

    };

    const fetchEmailCantidate = async (email) => {  
        setLoading(true);
        setError(null);

        try {
            const candidateData = await getEmailCandidate(email);
            setCandidate(candidateData);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
        
    }

    useEffect(() => {
        fetchJobList();
        fetchEmailCantidate(email);
    }, []);

    return (
        <>
        <ul>
            <h1 style={{textAlign: "center"}}>Available Positions</h1>
            
            {error && <p style={{color: "red", textAlign: "center", fontSize: "18px"}}>{error}</p>}
            {loading && <p style={{textAlign: "center", fontSize: "18px"}}>Loading...</p>}
            
            {jobList.map((job) => (
                <JobItem
                    jobTitle={job.title}
                    candidateId={candidate.candidateId}
                    candidateuuid={candidate.uuid}
                    applicationId={candidate.applicationId}  // antes "uuid"
                    jobId={job.id}
                />
            ))}
        </ul>
        </>
    );
}


