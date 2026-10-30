import facultyData from '../../data/faculty.json';

export default function FacultyDirectory() {
  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-8 border-b-2 border-blue-900 inline-block pb-2">Faculty Directory</h2>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {facultyData.map((faculty: any) => (
          <div key={faculty.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center hover:shadow-md transition-shadow">
            <div className="w-24 h-24 mx-auto bg-gray-200 rounded-full mb-4 flex items-center justify-center text-gray-400 overflow-hidden">
                <span className="text-sm">Image</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900">{faculty.name}</h3>
            <p className="text-blue-700 font-medium text-sm mb-1">{faculty.designation}</p>
            <p className="text-gray-500 text-sm mb-5">{faculty.email}</p>
            
            <div className="text-left bg-gray-50 p-4 rounded-lg text-sm border border-gray-100">
              <strong className="text-gray-800 block mb-2">Research Areas:</strong>
              <ul className="list-disc pl-5 text-gray-600 space-y-1">
                {faculty.researchAreas.map((area: string, idx: number) => (
                  <li key={idx}>{area}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}