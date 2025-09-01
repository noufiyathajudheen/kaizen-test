import { instance } from ".";

export const getTreatments = async () => {
  return await instance.get("/treatments").then((res) => res.data);
};

export const deleteTreatment = async (id) => {
  return await instance.delete(`/treatments/${id}`).then((res) => res.data);
};

export const addTreatment = async (treatment) => {
  return await instance.post("/treatments", treatment).then((res) => res.data);
};
