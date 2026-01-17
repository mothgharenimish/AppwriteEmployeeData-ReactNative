import { Client,Databases } from "appwrite";


const client = new Client()
    .setProject("696b0324002d457987b6")
    .setEndpoint("https://syd.cloud.appwrite.io/v1")

export const database = new Databases(client);