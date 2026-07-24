export default function ActivityCard() {

  const activities = [

    "Document uploaded successfully",

    "AI answered a question",

    "New user registered",

    "Document embeddings generated",

    "Conversation saved"

  ];

  return (

    <div className="bg-slate-900 rounded-3xl p-8">

      <h2 className="text-2xl font-bold text-white mb-6">

        Recent Activity

      </h2>

      <div className="space-y-5">

        {activities.map((item, index) => (

          <div
            key={index}
            className="flex items-center gap-4 bg-slate-800 p-5 rounded-xl"
          >

            <div className="h-3 w-3 rounded-full bg-green-500"></div>

            <p className="text-gray-300">

              {item}

            </p>

          </div>

        ))}

      </div>

    </div>

  );

}