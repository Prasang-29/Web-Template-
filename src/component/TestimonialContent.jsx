import { Card, CardContent } from "@/components/ui/card";


export default function TestimonialContent() {
  const TestimonialContent = [
    {
      text: "Share a real testimonial that hits some of your benefits from one of your popular customer.",
      name: "Sarah Steiner",
      role: "VP Sales at Google",
      image: "Sarah.jpg",
    },
    {
      text: "Make sure you only pick the right sentence to keep it short and simple.",
      name: "Dylan Ambrose",
      role: "Lead marketer at Netflix",
      image: "Dylan.jpg",
    },
    {
      text: "This is an awesome landing page template I've seen. I would use this for anything.",
      name: "Gabrielle Winn",
      role: "Co-founder of Acme Inc",
      image: "Gabrielle.jpg",
    },
  ];
  return (
    <div className="mt-15 bg-black flex items-center justify-center ">
      <div className="flex flex-col md:flex-row max-w-6xl gap-6 w-full">
        {TestimonialContent.map((item) => (
          <Card className="bg-gray-900 text-white border-none rounded-2xl p-8">
            <CardContent className="p-0">
              <p className="text-lg leading-relaxed mb-10">
                {item.text}{" "}
              </p>
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold">{item.name}</h4>
                  <p className="text-zinc-500 text-sm">{item.role}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
