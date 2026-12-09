import useAuth from "../../../hooks/useAuth";
import DailyGoal from "../components/DailyGoal";
import ProgressChart from "../components/ProgressChart";
import StatCard from "../components/StatCard";
import { getAverageScore, getStreak } from "../utils/progress";

function Dashboard() {
  const { user } = useAuth();
  const results = user.quizResults || [];
  const averageScore = getAverageScore(results);
  const streak = getStreak(results);
  const firstName = user.fullName.split(" ")[0];
  const isReturningUser = (user.loginCount || 1) > 1;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">
          {isReturningUser ? "Welcome Back" : "Welcome"}, {firstName} 👋
        </h1>

        <p className="text-slate-400">
          {isReturningUser
            ? "Here's your interview preparation summary."
            : "Your account is ready. Take a quiz or bookmark questions to start tracking your progress."}
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Quizzes Taken" value={results.length} color="text-cyan-400" />
        <StatCard
          title="Average Quiz Score"
          value={averageScore === null ? "–" : `${averageScore}%`}
          color="text-green-400"
        />
        <StatCard
          title="Current Streak"
          value={`${streak} ${streak === 1 ? "Day" : "Days"}`}
          color="text-yellow-400"
        />
        <StatCard title="Bookmarks" value={(user.bookmarks || []).length} color="text-pink-400" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ProgressChart />
        </div>

        <DailyGoal />
      </div>
    </div>
  );
}

export default Dashboard;
