import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import Loading from "./Loading";

function App() {
  let [loadingStatus, setLoadingStatus] = useState(false);

  const [count, setCount] = useState(0);
  let [question, setQuestion] = useState("");

  let [data, setData] = useState("");

  let handleSubmit = (e) => {
    e.preventDefault();
    setLoadingStatus(true);

    axios
      .post(`http://localhost:8120/ask`, { question })
      .then((res) => res.data)
      .then((finalRes) => {
        console.log(finalRes);
        if (finalRes._status) {
          setData(finalRes.finalData);
          setLoadingStatus(false);
        }
      });
    console.log(question);
  };

  return (
    <>
      <h1 className="text-center font-extrabold text-4xl md:text-5xl mb-2 bg-gradient-to-r from-blue-500 to-purple-600 text-transparent bg-clip-text">
        Gemini AI Chatbot
      </h1>

      <p className="text-center text-gray-600 mb-6 text-sm md:text-base">
        Your smart AI assistant — ask anything, get instant answers 🚀
      </p>

      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 py-10 px-4">
        <div className="max-w-6xl mx-auto bg-white/70 backdrop-blur-lg shadow-2xl rounded-2xl p-6 grid grid-cols-1 md:grid-cols-[30%_auto] gap-6 transition-all duration-500">
          {/* LEFT SIDE FORM */}
          <form
            onSubmit={handleSubmit}
            className="shadow-md rounded-xl p-4 bg-white flex flex-col gap-4"
          >
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask something to AI..."
              className="w-full h-[180px] border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            ></textarea>

            <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-lg font-semibold hover:scale-105 hover:shadow-lg transition-all duration-300">
              Generate
            </button>
          </form>

          {/* RIGHT SIDE RESPONSE */}
          <div className="border-l md:border-l border-gray-300 pl-4">
            <div className="h-[350px] md:h-[450px] overflow-y-auto p-4 bg-white rounded-xl shadow-inner transition-all duration-300">
              {loadingStatus ? (
                <div className="flex justify-center items-center h-full">
                  <Loading />
                </div>
              ) : (
                <div className="prose max-w-none text-gray-800">
                  <ReactMarkdown>{data}</ReactMarkdown>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
