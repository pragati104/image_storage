import React from "react";
import "animate.css";
import { Delete, Download, Trash2, Upload } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import { useStore } from "./store/useStore";
const Five_MB = 5 * 1024 * 1024;

const App = () => {
  const { images, setImage, deleteImage } = useStore();
  const chooseFile = (e) => {
    const input = e.target;
    const file = input.files[0];
    if (!file.type.startsWith("image/"))
      return toast.error("Please select an image file !", {
        position: "top-center",
      });

    if (file.size > Five_MB)
      return toast.error(
        "Image file is too large please select image less than 5MB !",
        {
          position: "top-center",
        }
      );

    const fileReader = new FileReader();
    fileReader.readAsDataURL(file);
    fileReader.onload = () => {
      setImage({
        id: Date.now(),
        name: file.name,
        size: file.size,
        binary: fileReader.result,
        createdAt: new Date(),
      });
      toast.success("New images added!");
    };
  };

  const downloadImage = (item) => {
    const a = document.createElement("a");
    a.href = item.binary;
    a.download = item.name;
    a.click();
    a.remove();
  };
  return (
    <div className="bg-gray-100 min-h-screen lg:px-0 px-8 ">
      <div className="lg:w-9/12 mx-auto py-10 space-y-8">
        <h1 className="text-4xl font-bold text-center">Image Storage</h1>
        <button className="w-full relative hover:scale-115 transition-transform duration-300 hover:shadow-lg lg:w-8/12 mx-auto border-2 border-dashed border-amber-400 flex flex-col items-center gap-4 text-white py-16 bg-[linear-gradient(19deg,#667eea,#764ba2,hsl(181.0,83.23841912405426%,58.411363427338756%))] rounded-xl  ">
          <Upload className="w-16 h-16" />
          <h1 className="text-xl font-medium">Click me to add an image</h1>
          <input
            className="absolute top-0 left-0 opacity-0 w-full h-full rounded-xl"
            type="file"
            onChange={chooseFile}
          ></input>
        </button>
        <div className="grid lg:grid-cols-3 gap-8 py-4 overflow-hidden">
          {images.map((item, index) => (
            <div key={index}>
              <img
                src={item.binary}
                className="w-full h-125 object-cover rounded-t-xl hover:scale-110 transition-transform duration-300 hover:shadow-lg"
              />
              <div className="bg-white p-3 rounded-b-xl">
                <h1 className="font-semibold text-rose-900">{item.name}</h1>
                <p className="font-bold text-gray-500">
                  {(item.size / 1024 / 1024).toFixed(1)}MB
                </p>
                <div className="mt-3 flex gap-3">
                  <button
                    onClick={() => downloadImage(item)}
                    className="w-8 h-8 bg-green-500 rounded-xl flex items-center justify-center text-white hover:bg-cyan-500 hover:scale-110 transition-transform duration-300 hover:shadow-lg"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteImage(item.id)}
                    className="w-8 h-8 bg-red-500 rounded-xl flex items-center justify-center text-white hover:bg-pink-500 hover:scale-110 transition-transform duration-300 hover:shadow-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default App;
