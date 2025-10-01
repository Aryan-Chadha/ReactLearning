const conf = {
    appwriteEndpoint: String(import.meta.env.VITE_APPWRITE_ENDPOINT),
    appwriteProjectId: String(import.meta.env.VITE_APPWRITE_PROJID),
    appwriteDatabaseId: String(import.meta.env.VITE_APPWRITE_DBID),
    appwriteCollectionId: String(import.meta.env.VITE_APPWRITE_COLID),
    appwriteBucketId: String(import.meta.env.VITE_APPWRITE_BUCKID),
    tinyApiKey: String(import.meta.env.VITE_TINYMCE_APIKEY)
}

export default conf;