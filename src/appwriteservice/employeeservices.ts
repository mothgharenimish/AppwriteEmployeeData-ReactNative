import { database } from "../appwriteclient/appwriteclient";
import { ID } from "appwrite";

type Employee_Data = {
  Name: string;
  Employee_No: string;
  Department: string;
  employee_performance: string;
  employee_joining_date: string;
};

export async function handlemployeedata(employee: Employee_Data) {
  try {
    const response = await database.createDocument(
      "696b3768003e6efc829f",   // databaseId
      "696b37d3001ff22fd0aa",   // collectionId
      ID.unique(),
      employee
    );

    return response;
  } catch (error: any) {
    console.log("Appwrite createDocument error:", error);
    throw error;
  }
}
