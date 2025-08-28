import { SlCloudUpload } from "react-icons/sl";
function Image_Uploader(){
    return(
        <>
        <div className="mx-auto mt-10 border-4 h-70 w-full sm:w-3/4 md:w-2/3 lg:w-1/2 xl:w-1/3 flex flex-col justify-center items-center rounded-2xl  p-6 text-center">
        <SlCloudUpload className="text-3xl mb-4"/>
        <h1 className="text-lg font-semibold">Drag and drop an Image here</h1>
        <h1 className="text-sm text-gray-800">or click to upload</h1>
        </div>
        </>
    )
}
export default Image_Uploader