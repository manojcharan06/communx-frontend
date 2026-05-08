"use client";
/* eslint-disable @next/next/no-img-element */

export default function TestimonialsSection() {
  const testimonials = [
    {
      quote: `"CommunX helped me find my voice and speak with so much confidence. It's like a coach in my pocket."`,
      name: "Priya S.",
      role: "Marketing Manager",
      image: "https://i.pravatar.cc/150?u=priya"
    },
    {
      quote: `"The feedback is spot on. I improved my presentations and got promoted!"`,
      name: "Aarav M.",
      role: "Product Designer",
      image: "https://i.pravatar.cc/150?u=aarav"
    },
    {
      quote: `"I love the community and challenges. It keeps me consistent and motivated."`,
      name: "Neha K.",
      role: "Student",
      image: "https://i.pravatar.cc/150?u=neha"
    }
  ];

  return (
    <section className="py-20 relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-2xl font-bold tracking-tight text-white">Loved by learners, everywhere</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((test, idx) => (
          <div key={idx} className="bg-[#0f172a]/50 border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:bg-[#0f172a] hover:border-white/10 transition-all duration-300 cursor-default group">
             <div>
               <div className="text-blue-500 text-4xl leading-none font-serif opacity-50 mb-4 group-hover:opacity-100 transition-opacity">“</div>
               <p className="text-gray-300 text-sm leading-relaxed mb-8">{test.quote}</p>
             </div>
             
             <div className="flex items-center gap-3">
               <img src={test.image} alt={test.name} className="w-10 h-10 rounded-full border border-white/10" />
               <div>
                  <h4 className="text-white text-sm font-semibold">{test.name}</h4>
                  <p className="text-gray-500 text-xs">{test.role}</p>
               </div>
             </div>
          </div>
        ))}
      </div>

      {/* Little pagination dots below */}
      <div className="flex justify-center gap-2 mt-12">
         <div className="w-2 h-2 rounded-full bg-blue-500"></div>
         <div className="w-2 h-2 rounded-full bg-white/20"></div>
         <div className="w-2 h-2 rounded-full bg-white/20"></div>
         <div className="w-2 h-2 rounded-full bg-white/20"></div>
      </div>
    </section>
  );
}
