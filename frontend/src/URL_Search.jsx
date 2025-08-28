function URL_Search(){
    return(
        <>
        <div className="mx-auto rounded-lg flex h-10 w-full sm:w-3/4 md:w-2/3 lg:w-1/2 xl:w-1/3">
            <input
          type="text"
          placeholder="Paste URL (e.g., https://example.com/image.jpg)"
          className="w-full h-12 px-4 rounded-lg border-2 border-gray-400 focus:outline-none 
                     focus:ring-2 focus:ring-blue-500 bg-gray-300 text-sm"
        />
        <button className="mx-2 h-12 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">Paste URL</button>
        </div>
        </>
    )
}
export default URL_Search