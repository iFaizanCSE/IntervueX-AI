function Dashboard() {
  const username = localStorage.getItem("username") || "User";
  return (

    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-950 text-white p-10">

      <h1 className="text-5xl font-bold mb-10 text-center">
        {username}'s Dashboard
      </h1>
      <div className="bg-white/10 backdrop-blur-lg p-6 rounded-3xl border border-white/10 shadow-2xl mb-10">

  <h2 className="text-2xl font-bold text-blue-400 mb-4">
    Candidate Profile
  </h2>

  <p className="text-lg">
    Username: {username}
  </p>

  <p className="text-lg mt-2">
    Account Status: Active
  </p>

</div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Score Card */}

        <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl border border-white/10 shadow-2xl">

          <h2 className="text-2xl font-bold text-blue-400 mb-4">
            Overall Score
          </h2>

          <p className="text-6xl font-bold text-green-400">
            --
          </p>

        </div>

        {/* Interviews */}

        <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl border border-white/10 shadow-2xl">

          <h2 className="text-2xl font-bold text-pink-400 mb-4">
            Interviews Completed
          </h2>

          <p className="text-6xl font-bold">
            0
          </p>

        </div>

        {/* Confidence */}

        <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl border border-white/10 shadow-2xl">

          <h2 className="text-2xl font-bold text-yellow-400 mb-4">
            Confidence Level
          </h2>

          <p className="text-6xl font-bold">
            --
          </p>

        </div>

      </div>

      {/* AI Summary */}

      <div className="bg-white/10 backdrop-blur-lg p-10 rounded-3xl border border-white/10 shadow-2xl mt-12">

        <h2 className="text-3xl font-bold text-green-400 mb-6">
          AI Performance Summary
        </h2>

        <p className="text-lg text-gray-200 leading-9">

          The candidate demonstrated strong communication skills,
          confidence and technical understanding during the interview.

          AI analysis suggests improving problem-solving explanation
          and maintaining concise answers for technical rounds.

          Overall performance is above average and suitable for
          entry-level software engineering interviews.

        </p>

      </div>

    </div>

  );

}

export default Dashboard;