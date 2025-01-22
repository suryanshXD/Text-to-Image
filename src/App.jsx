import { useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);

  const onsubmit = async () => {
    setLoading(true);
    const response = await axios.post(
      `${import.meta.env.VITE_REACT_MODEL}`,
      {
        inputs: text,
      },
      {
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_REACT_API_URL}`,
        },
        responseType: "blob",
      }
    );
    const result = await response.data;
    const imageUrl = URL.createObjectURL(result);
    setImage(imageUrl);
    setLoading(false);
  };

  return (
    <>
      <div className="font-semibold text-xl pl-8 pt-3">Text-to-Image</div>
      <div>
        <div className="flex flex-col mt-10 ml-80 w-1/2 gap-4">
          <input
            onChange={(e) => {
              setText(e.target.value);
            }}
            className="ring-1 ring-black pb-20 p-2"
            type="text"
            placeholder="Write your prompt here!"
          />
          <button
            onClick={onsubmit}
            className="px-2 py-2 ring-1 ring-black text-white bg-slate-900"
          >
            Generate
          </button>
          {loading && (
            <div className="pt-2">Loading it might take up a minute...</div>
          )}
          <div>
            <img className="pt-5" src={image} />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
