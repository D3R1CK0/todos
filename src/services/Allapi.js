import { BaseUrl } from "./BaseUrl";
import commonapi from "./CommonApi";

export const addTask=async (reqBody) => {
    return await commonapi(`post`,`${BaseUrl}/TODOS`,reqBody)
}
export const getTask = async () => {
  return await commonapi(`get`, `${BaseUrl}/TODOS`, "");
};
export const deleteTask=async(id)=>{
  return await commonapi(`delete`,`${BaseUrl}/TODOS/${id}`,"")
}
export const updateTask=async (id,reqBody) => {
  return await commonapi('patch',`${BaseUrl}/TODOS/${id}`,reqBody)
}


