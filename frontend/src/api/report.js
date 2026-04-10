import API from "./axios"

export const downloadReport = async (month,year)=>{

    const res = await API.get(
        `/reports/monthly?month=${month}&year=${year}`,
        { responseType:"blob" }
    )

    return res
}