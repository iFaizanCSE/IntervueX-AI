import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function Interview() {
  const navigate = useNavigate();
  const questions = [

    "Tell me about yourself.",

    "What are your strengths?",

    "Why should we hire you?",

    "Explain your final year project.",

    "Where do you see yourself in 5 years?"

  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [answer, setAnswer] = useState("");

  const [feedback, setFeedback] = useState("");

  const [loading, setLoading] = useState(false);

  const [listening, setListening] = useState(false);

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  const recognition = new SpeechRecognition();

  recognition.continuous = false;

  recognition.lang = "en-US";

  recognition.onresult = (event) => {

    const transcript = event.results[0][0].transcript;

    setAnswer((prev) => prev + " " + transcript);

    setListening(false);

  };

  recognition.onerror = () => {

    setListening(false);

    alert("Mic error occurred");

  };

  const startListening = () => {

    setListening(true);

    recognition.start();

  };

  const nextQuestion = async () => {

    try {

      setLoading(true);

      const response = await axios.post(

        "http://127.0.0.1:5000/evaluate",

        {

          question: questions[currentQuestion],

          answer: answer

        }

      );

      const aiFeedback = response.data.feedback;

      setFeedback(aiFeedback);

      const speech = new SpeechSynthesisUtterance(aiFeedback);

      speech.lang = "en-US";

      speech.rate = 1;

      window.speechSynthesis.speak(speech);

      setLoading(false);

      if (currentQuestion < questions.length - 1) {

  setTimeout(() => {

    setCurrentQuestion(currentQuestion + 1);

    setAnswer("");

    setFeedback("");

  }, 5000);

} else {

  alert("Interview Completed Successfully!");

  navigate("/dashboard");

}

    

    } catch (error) {

      console.log(error);

      setLoading(false);

      alert("Evaluation failed");

    }

  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-950 text-white flex justify-center items-center p-6">

      <div className="bg-white/10 backdrop-blur-lg p-10 rounded-3xl w-full max-w-4xl border border-white/10 shadow-2xl">

        <h1 className="text-4xl font-bold mb-8 text-center">
          AI Mock Interview
        </h1>

        <div className="mb-6">

          <p className="text-blue-400 text-lg mb-3">
            Question {currentQuestion + 1}
          </p>

          <h2 className="text-3xl font-semibold">
            {questions[currentQuestion]}
          </h2>
          <p className="text-gray-300 mt-2">
  Progress: {currentQuestion + 1} / {questions.length}
</p>
        </div>

        <textarea

          rows="7"

          value={answer}

          onChange={(e) => setAnswer(e.target.value)}

          placeholder="Type or speak your answer..."

          className="w-full p-5 rounded-2xl text-black text-lg outline-none"

        />

        <div className="flex gap-4 mt-6">

          <button

            onClick={startListening}

            className={`px-6 py-3 rounded-2xl text-lg ${
              listening
                ? "bg-red-500"
                : "bg-green-500 hover:bg-green-600"
            }`}

          >
            {listening ? "Listening..." : "🎤 Start Speaking"}
          </button>

        </div>

        {loading && (

          <div className="bg-yellow-500/20 border border-yellow-500 p-5 rounded-2xl mt-6 text-center">

            <h2 className="text-2xl font-bold text-yellow-300">
              AI is analyzing your answer...
            </h2>

          </div>

        )}

        {feedback && (

          <div className="bg-white/10 p-6 rounded-2xl mt-6 border border-white/10">

            <h2 className="text-2xl font-bold text-green-400 mb-3">
              AI Feedback
            </h2>

            <p className="text-lg whitespace-pre-wrap text-gray-200 leading-8">
              {feedback}
            </p>

          </div>

        )}

        <div className="flex justify-end mt-8">

          <button

            onClick={nextQuestion}

            className="bg-blue-500 hover:bg-blue-600 px-8 py-3 rounded-2xl text-lg transition"

          >
            Next Question
          </button>

        </div>

      </div>

    </div>

  );

}

export default Interview;