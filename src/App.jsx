import { useEffect, useState } from "react";
import "./App.css";
import { URL } from "./constaints";
import { useRef } from "react";
import RecentSearch from "./components/RecentSearch";
import QuestionAnswer from "./components/QuestionAnswer";

const App = () => {
  const [query, SetQuery] = useState("");
  const [result, SetResult] = useState([]);
  const [recentHistory, SetRecentHistory] = useState(
    JSON.parse(localStorage.getItem("history"))
  );
  const [selecetdHistory, SetSelectedHistory] = useState("");

  const [loader, SetLoader] = useState(false);

  const scrollToAnswer = useRef();

  const askQuery = async () => {
    if (!query && !selecetdHistory) {
      return false;
    }

    if (query) {
      if (localStorage.getItem("history")) {
        let history = JSON.parse(localStorage.getItem("history"));
        history = [query, ...history];
        localStorage.setItem("history", JSON.stringify(history));
        SetRecentHistory(history);
      } else {
        localStorage.setItem("history", JSON.stringify([query]));
        SetRecentHistory([query]);
      }
    }

    const payloadData = query ? query : selecetdHistory;

    const payload = {
      contents: [
        {
          parts: [
            {
              text: payloadData,
            },
          ],
        },
      ],
    };

    SetLoader(true);

    let response = await fetch(URL, {
      method: "POST",
      body: JSON.stringify(payload),
    });

    response = await response.json();
    let stringData = response.candidates[0].content.parts[0].text;

    stringData = stringData.split("* ");
    stringData = stringData.map((i) => i.trim());

    console.log(recentHistory);

    SetResult([
      ...result,
      { type: "q", text: query ? query : selecetdHistory },
      { type: "a", text: stringData },
    ]);
    SetQuery("");

    setTimeout(() => {
      scrollToAnswer.current.scrollTop = scrollToAnswer.current.scrollHeight;
    }, 500);

    SetLoader(false);
  };

  // console.log(result);

  const isEnter = (e) => {
    console.log(e.key);
    if (e.key === "Enter") {
      askQuery();
    }
  };
  useEffect(() => {
    console.log(selecetdHistory);
    askQuery();
  }, [selecetdHistory]);

  // dark mode
  const [darkMode, SetDarkMode] = useState("dark");
  useEffect(() => {
    console.log(darkMode);
    if (darkMode === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className={darkMode === "dark" ? "dark" : "light"}>
      <div className="grid grid-cols-5 h-screen text-center ">
        <select
          onChange={(e) => SetDarkMode(e.target.value)}
          name=""
          id=""
          className="fixed bottom-0 p-5 dark:text-white outline-none"
        >
          <option value="dark" className="dark:text-black">
            Dark
          </option>
          <option value="light" className="dark:text-black">
            Light
          </option>
        </select>
        <RecentSearch
          recentHistory={recentHistory}
          SetRecentHistory={SetRecentHistory}
          SetSelectedHistory={SetSelectedHistory}
        />
        <div className="col-span-4 p-10 ">
          <h1 className="text-5xl bg-clip-text text-transparent bg-gradient-to-r from-pink-700 to-violet-700 pb-10 font-bold">
            Hello User, Ask Me Anything
          </h1>

          {loader ? (
            <div role="status">
              <svg
                aria-hidden="true"
                className="inline w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
                viewBox="0 0 100 101"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                  fill="currentColor"
                />
                <path
                  d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                  fill="currentFill"
                />
              </svg>
              <span className="sr-only">Loading...</span>
            </div>
          ) : null}

          <div
            ref={scrollToAnswer}
            className="container h-110 overflow-x-hidden"
          >
            <div className="dark:text-zinc-300 text-black">
              <ul>
                {result.map((item, index) => (
                  <QuestionAnswer key={index} item={item} index={index} />
                ))}
              </ul>
            </div>
          </div>
          <div
            className="dark:bg-zinc-800 bg-lime-200
           p-1 w-1/2 
           dark:text-white 
           text-black
            m-auto 
           rounded-4xl 
           border-2  
            flex"
          >
            <input
              className="w-full h-16 p-4 outline-none"
              type="text"
              placeholder="Ask me anything..."
              value={query}
              onChange={(e) => SetQuery(e.target.value)}
              onKeyDown={isEnter}
            />
            <button className="pr-5" onClick={askQuery}>
              Ask
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
