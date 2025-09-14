function RecentSearch({ recentHistory, SetRecentHistory, SetSelectedHistory }) {
  const clearHistory = () => {
    localStorage.clear();
    SetRecentHistory([]);
  };
  return (
    <>
      <div className="col-span-1 dark:bg-zinc-900 bg-lime-200 pt-5 border-r-2 dark:border-r-white">
        <h1 className=" pb-5 text-xl dark:text-white text-black flex text-center justify-center border-b-2">
          <span className="pr-10">Recent Search</span>
          <button onClick={clearHistory} className="text-white cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="24px"
              viewBox="0 -960 960 960"
              width="24px"
              className="fill-black dark:fill-white"
            >
              <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z" />
            </svg>
          </button>
        </h1>
        <ul className="text-left overflow-auto mt-4">
          {recentHistory &&
            recentHistory.map((item, index) => (
              <li
                key={index}
                onClick={() => SetSelectedHistory(item)}
                className=" pt-1 capitalize pl-5 dark:text-zinc-400 cursor-pointer  hover:bg-zinc-700 
             
                hover:text-zinc-200 truncate"
              >
                {item}
              </li>
            ))}
        </ul>
      </div>
    </>
  );
}

export default RecentSearch;
