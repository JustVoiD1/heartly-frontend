import { useState } from "react";
import CoolBackground from "./components/CoolBackground";
import { HeartPulse } from "lucide-react";

interface featureType {
  age: number | "";
  sex: number | "";
  cp: number | "";
  trestbps: number | "";
  chol: number | "";
  fbs: number | "";
  restecg: number | "";
  thalach: number | "";
  exang: number | "";
  oldpeak: number | "";
  slope: number | "";
  ca: number | "";
  thal: number | "";
}


interface resultType {
  prediction: number;
  probability: number;
}

const defaultFeatures: featureType = {
  age: 18,
  sex: 0,
  cp: 0,
  trestbps: 0,
  chol: 0,
  fbs: 0,
  restecg: 0,
  thalach: 0,
  exang: 0,
  oldpeak: 0,
  slope: 0,
  ca: 0,
  thal: 0,
};

const labels = {
  age: 'Age: (yrs)',
  sex: 'Sex:',
  cp: 'chest pain type (4 values):',
  trestbps: 'resting blood pressure (mm Hg):',
  chol: 'serum cholestoral (mg/dl)',
  fbs: 'Fasting Blood Sugar > 120 mg/dl',
  restecg: 'ecg result type',
  thalach: 'maximum heart rate achieved',
  exang: 'exercise induced angina',
  oldpeak: 'ST depression induced by exercise relative to rest',
  slope: 'the slope of the peak exercise ST segment',
  ca: 'number of major vessels (0-3) colored by flourosopy',
  thal: 'thal (0 = normal; 1 = fixed defect; 2 = reversable defect):',
}
const SERVER_URL = import.meta.env.VITE_BACKEND_SERVER_URL!;
const SERVER_PORT = import.meta.env.VITE_BACKEND_SERVER_PORT!;

export default function App() {
  const [values, setValues] = useState<featureType>(defaultFeatures);
  const [result, setResult] = useState<resultType | null>(null);
  function getStyle(value: number): string {
    if (value >= 80 && value <= 100) return 'text-green-400'
    else if (value >= 60 && value < 80) return 'text-yellow-400'
    else if (value >= 40 && value < 60) return 'text-orange-400'
    else if (value >= 0 && value < 40) return 'text-red-500'
    else return 'text-black'
  }

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setValues({ ...values, [name]: value === '' ? '' : Number(value) });
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const features = Object.values(values).map((val) =>
      val === '' ? 0 : Number(val)
    );

    const res = await fetch(`${SERVER_URL as unknown as string}:${SERVER_PORT as unknown as string}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ features }),
    });
    const data = await res.json();
    setResult(data);
  };

  return (<>
    <div className="h-screen w-screen relative pt-10">
      <CoolBackground />

      {/* Your content goes here */}
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="bg-white/60 backdrop-blur-2xl shadow-lg rounded-lg p-8 border border-gray-200">
          <div className="flex items-center justify-center gap-2 mb-6 ">
            <HeartPulse className="text-red-500" />
            <h2 className="text-2xl font-bold text-center text-rose-500">
              Heartly
            </h2>
            <span className="text-xl">— predict chances of heart risks</span>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-3 gap-2">

              {Object.keys(defaultFeatures).map((key) => {
                const k = key as keyof featureType;
                // render a select for 'sex'
                if (key === "sex") {
                  return (
                    <div key={key}>
                      <label
                        htmlFor={key}
                        className="block text-sm font-medium text-gray-700 capitalize"
                      >
                        {labels[key]}
                      </label>
                      <select
                        name={key}
                        id={key}
                        value={String(values[k])}
                        onChange={onChange}
                        required
                        className={`mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500`}
                      >
                        <option value="0">Female</option>
                        <option value="1">Male</option>
                      </select>
                    </div>
                  );
                }
                else if (key === "fbs") {
                  return (
                    <div key={key}>
                      <label
                        htmlFor={key}
                        className="block text-sm font-medium text-gray-700 capitalize"
                      >
                        {labels[key]}
                      </label>
                      <select
                        name={key}
                        id={key}
                        value={String(values[k])}
                        onChange={onChange}
                        required
                        className={`mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500`}
                      >
                        <option value="0">No</option>
                        <option value="1">Yes</option>
                      </select>
                    </div>
                  );
                }
                else if (key === "exang") {
                  return (
                    <div key={key}>
                      <label
                        htmlFor={key}
                        className="block text-sm font-medium text-gray-700 capitalize"
                      >
                        {labels[key]}
                      </label>
                      <select
                        name={key}
                        id={key}
                        value={String(values[k])}
                        onChange={onChange}
                        required
                        className={`mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500`}
                      >
                        <option value="0">No</option>
                        <option value="1">Yes</option>
                      </select>
                    </div>
                  );
                }

                return (
                  <div key={key}>
                    <label
                      htmlFor={key}
                      className="block text-sm font-medium text-gray-700 capitalize"
                    >
                      {labels[key as keyof featureType]}
                    </label>
                    <input
                      type="number"
                      name={key}
                      id={key}
                      value={values[k]}
                      onChange={onChange}
                      required
                      className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500"
                    />
                  </div>
                );
              })}
            </div>
            <button
              type="submit"
              className="w-full text-xl font-semibold bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:bg-gradient-to-r hover:from-pink-600 hover:to-rose-600 hover:text-pink-100 py-2 px-4 rounded-md hover:bg-neutral-300/30 transition"
            >
              Predict
            </button>
          </form>

          {result && (
            <div className="flex justify-between mt-6 p-4 border-t border-gray-200 text-gray-800">
              <p>
                <span className={`${getStyle(100 - result.prediction * 100)} text-xl`}>
                  {(result.prediction === 1 ? "High chance" : "Low chance") + ' of having heart disease'}
                </span>
              </p>
              <p className={`${getStyle(result.probability * 100)}`}>
                <span className="font-bold">Confidence:</span>{" "}
                <span>
                  {result.probability ? `${(result.probability * 100).toFixed(2)}%` : "N/A"}
                </span>
              </p>
            </div>
          )}
        </div>
      </div>

    </div>
  </>


  );
}
