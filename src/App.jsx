import { useState } from "react";

function App() {
  const [link, setLink] = useState("");
  const [status, setStatus] = useState("");
  const [processing, setProcessing] = useState(false);
  const [notesReady, setNotesReady] = useState(false);

  // notesReady(false);
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!link.trim()) {
      alert("Enter a valid YouTube Link");
      return;
    }

    console.log("Submitted link:", link);
    setStatus("Queued");
    setProcessing(true);
    setTimeout(() =>{
      setStatus("Processing");
    }, 5000);


    setTimeout(() =>{
      setStatus("Done");
      setProcessing(false);

      setTimeout(() => {setStatus("")},2000);
      setNotesReady(true);
    }, 10000);
  };

  const sendWhatsapp = (e) =>{
    e.preventDefault();
    prompt("Enter the number to which u want to send the Notes", 0);
  }

  const sendTelegram = (e) =>{
    e.preventDefault();
    prompt("Enter the user-id/username to which u want to send the Notes", 0);
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-6"
      >
        <h1 className="text-2xl font-bold text-center text-gray-800">
          LECTURE NOTES GENERATION
        </h1>
        <input
          type="text"
          value={link}
          placeholder="Enter the link"
          onChange={(e) => setLink(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg 
                     focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
        <div className="grid grid-cols-3 gap-3">
          <button
            type="button"
            className="w-full bg-blue-600 text-white py-2.5 rounded-lg 
                       font-semibold hover:bg-blue-700 transition-all
                        disabled:opacity-50 disabled:cursor-not-allowed
                       "
            disabled = {processing || !notesReady}
          >
            Preview
          </button>
          <button
            type="button"
            onClick={sendTelegram}
            className="flex items-center justify-center bg-blue-500 text-white py-2.5 rounded-lg hover:bg-blue-600 transition
            disabled:opacity-50 disabled:cursor-not-allowed
            "
            disabled = {processing || !notesReady}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22"
              viewBox="0 0 24 24" fill="currentColor" className="mr-1">
              <path d="M12 0C5.37258 0 0 5.37263 0 12C0 18.6274 5.37258 24 
                12 24C18.6274 24 24 18.6274 24 12C24 5.37263 18.6274 0 12 0ZM17.8898 
                7.4665L16.1884 16.5255C16.0622 17.1855 15.6742 17.3395 15.1318 
                17.0395L12.1318 14.8205L10.6842 16.2225C10.5434 16.3633 10.4235 
                16.4832 10.1606 16.4832L10.3718 13.4315L15.815 8.3915C16.051 
                8.1745 15.761 8.0555 15.4318 8.2735L9.0034 12.4535L6.0354 
                11.5205C5.38778 11.3173 5.3726 10.8851 6.1742 10.5765L17.039 
                6.3775C17.5518 6.1865 17.9978 6.4985 17.8898 7.4665Z" />
            </svg>
          </button>
          <button
            type="button"
            onClick={sendWhatsapp}
            className="flex items-center justify-center bg-green-500 text-white py-2.5 rounded-lg hover:bg-green-600 transition
            
            disabled:opacity-50 disabled:cursor-not-allowed
            "
            disabled = {processing || !notesReady}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22"
              viewBox="0 0 24 24" fill="currentColor" className="mr-1">
              <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.58-5.95C.164 
                5.355 5.52 0 12.082 0c3.17 0 6.167 1.236 8.413 3.482a11.82 
                11.82 0 013.48 8.41c-.003 6.564-5.36 11.92-11.925 11.92a11.9 
                11.9 0 01-5.96-1.58L.057 24zm6.597-3.807c1.74 1.03 3.276 
                1.637 5.392 1.637 5.448 0 9.886-4.434 9.889-9.878.003-5.462-4.415-9.89-9.881-9.89-5.466 0-9.887 
                4.428-9.89 9.89 0 2.26.753 4.34 2.027 6.063l-.986 3.602 
                3.45-.974zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.94 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.174.2-.298.299-.497.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 
                1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.077 4.487.709.306 
                1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 
                1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
            </svg>
          </button>

        </div>
        <button
          type="submit"
          className="w-full bg-white text-black py-2.5 rounded-lg font-semibold
                     border border-gray-300
                     hover:bg-black hover:text-white transition-all duration-200
                     disabled:opacity-50 disabled:cursor-not-allowed
                     "
        disabled={processing}
        >
          Generate
        </button>
        {status && (
          <p className="text-center font-semibold text-gray-700">{status}</p>
        )}
      </form>
    </div>
  );
}

export default App;
