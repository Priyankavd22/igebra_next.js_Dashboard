"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Papa from "papaparse";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ScatterChart, Scatter,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer
} from "recharts";

interface StudentData {
  name: string;
  assessment_score: number;
  attention: number;
  comprehension: number;
  focus: number;
  retention: number;
  engagement_time: number;
}

export default function Dashboard() {
  const [data, setData] = useState<StudentData[]>([]);
  const [showDetails, setShowDetails] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<StudentData | null>(null);

  // Load big dataset from CSV
  useEffect(() => {
    Papa.parse("/students_data.csv", {
      download: true,
      header: true,
      dynamicTyping: true,
      complete: (result) => {
        const students = result.data as StudentData[];
        setData(students);
        if (students.length > 0) {
          setSelectedStudent(students[0]);
        }
      },
    });
  }, []);

  if (data.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-lg text-gray-600">Loading student records...</p>
      </div>
    );
  }

  const avgScore = Math.round(data.reduce((a, b) => a + b.assessment_score, 0) / data.length);
  const avgAttention = Math.round(data.reduce((a, b) => a + b.attention, 0) / data.length);

  const radarChartData = selectedStudent ? [
    { skill: "Comprehension", value: selectedStudent.comprehension },
    { skill: "Attention", value: selectedStudent.attention },
    { skill: "Focus", value: selectedStudent.focus },
    { skill: "Retention", value: selectedStudent.retention },
    { skill: "Engagement", value: selectedStudent.engagement_time },
  ] : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 text-gray-800 p-6">
      {!showDetails ? (
        // Landing Page
        <motion.div
          className="flex flex-col items-center justify-center h-[80vh] text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl font-extrabold text-indigo-700 mb-4">
            📊 Cognitive Analytics Dashboard
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Loaded {data.length} student records.  
            Click below to explore insights.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowDetails(true)}
            className="px-8 py-3 text-lg font-semibold text-white bg-indigo-600 rounded-2xl shadow-lg hover:bg-indigo-700"
          >
            View Insights →
          </motion.button>
        </motion.div>
      ) : (
        // Dashboard
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {/* Header */}
          <header className="mb-10">
            <h2 className="text-4xl font-bold text-gray-900">Dashboard Overview</h2>
            <p className="text-gray-600 mt-1">
              Showing analytics for {data.length} students
            </p>
          </header>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
            <motion.div whileHover={{ scale: 1.02 }} className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Average Assessment Score</h3>
              <p className="text-4xl font-bold text-indigo-600">{avgScore}</p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Average Attention Span</h3>
              <p className="text-4xl font-bold text-teal-500">{avgAttention}%</p>
            </motion.div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Bar Chart - Show Top 10 only (for clarity) */}
            <motion.div whileHover={{ scale: 1.01 }} className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-xl font-semibold mb-4">Top 10 Scores</h3>
              <div className="w-full h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[...data].sort((a, b) => b.assessment_score - a.assessment_score).slice(0, 10)}>
                    <XAxis dataKey="name" stroke="#4b5563" />
                    <YAxis stroke="#4b5563" />
                    <Tooltip contentStyle={{ backgroundColor: '#111827', color: '#fff' }} />
                    <Bar dataKey="assessment_score" fill="#6366f1" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Scatter Plot */}
            <motion.div whileHover={{ scale: 1.01 }} className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-xl font-semibold mb-4">Attention vs Score</h3>
              <div className="w-full h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart>
                    <XAxis type="number" dataKey="attention" name="Attention" unit="%" stroke="#4b5563" />
                    <YAxis type="number" dataKey="assessment_score" name="Score" stroke="#4b5563" />
                    <Tooltip contentStyle={{ backgroundColor: '#111827', color: '#fff' }} />
                    <Scatter name="Students" data={data.slice(0, 200)} fill="#14b8a6" /> {/* limit for performance */}
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Radar Chart */}
            {selectedStudent && (
              <motion.div whileHover={{ scale: 1.01 }} className="bg-white p-6 rounded-2xl shadow-md lg:col-span-2">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold">Cognitive Profile: {selectedStudent.name}</h3>
                  <select
                    value={selectedStudent.name}
                    onChange={(e) => {
                      const student = data.find(s => s.name === e.target.value);
                      setSelectedStudent(student || null);
                    }}
                    className="p-2 border border-gray-300 rounded-md shadow-sm"
                  >
                    {data.slice(0, 50).map(student => ( // limit dropdown to first 50
                      <option key={student.name} value={student.name}>{student.name}</option>
                    ))}
                  </select>
                </div>
                <div className="w-full h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarChartData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="skill" stroke="#4b5563" />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} />
                      <Radar name={selectedStudent.name} dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={0.6} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}
