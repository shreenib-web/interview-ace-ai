import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import useAuth from "../../../hooks/useAuth";
import { getWeeklyScores } from "../utils/progress";

function ProgressChart() {
  const { user } = useAuth();
  const data = getWeeklyScores(user?.quizResults || []);
  const hasData = data.some((day) => day.score !== null);

  return (
    <div className="bg-slate-900 rounded-xl p-6 shadow-lg">
      <h2 className="text-white text-xl font-semibold mb-1">
        Weekly Progress
      </h2>
      <p className="text-slate-400 text-sm mb-4">Average quiz score per day</p>

      <div className="h-72">
        {hasData ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid stroke="#334155" />
              <XAxis dataKey="day" stroke="#94A3B8" />
              <YAxis stroke="#94A3B8" domain={[0, 100]} unit="%" />
              <Tooltip formatter={(value) => [`${value}%`, "Score"]} />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#06B6D4"
                strokeWidth={3}
                connectNulls
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-400 text-center">
            No quizzes this week yet. Take a quiz to see your progress here.
          </div>
        )}
      </div>
    </div>
  );
}

export default ProgressChart;
