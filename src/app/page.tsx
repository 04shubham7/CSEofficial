import notices from '../data/notices.json';

export default function Home() {
  return (
    <div className="space-y-10">
      <section className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
        <h1 className="text-4xl font-bold text-blue-900 mb-4">Department of Computer Science & Engineering</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto px-4">
          Welcome to the CSE department at IIIT Bhagalpur. We focus on cutting-edge research, 
          quality education, and industry-oriented curriculum.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-blue-900 inline-block pb-2">Notice Board</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {notices.map((notice: any) => (
            <div key={notice.id} className={`p-6 bg-white rounded-lg shadow-sm border-l-4 ${notice.important ? 'border-red-500' : 'border-blue-500'}`}>
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg text-gray-900">{notice.title}</h3>
                {notice.important && <span className="bg-red-100 text-red-800 text-xs font-semibold px-2.5 py-0.5 rounded">Important</span>}
              </div>
              <p className="text-sm text-gray-500 mb-3">{notice.date} | {notice.category}</p>
              <p className="text-gray-700">{notice.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}